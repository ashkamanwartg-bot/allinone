<?php
declare(strict_types=1);
// LearnFunLife. Store all personal information above the public web directory.
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('Cross-Origin-Resource-Policy: same-origin');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
function sendJSON(array $data,int $code=200): never {
    http_response_code($code);
    echo json_encode($data, JSON_THROW_ON_ERROR|JSON_UNESCAPED_SLASHES);
    exit;
}
function problem(string $msg,int $code=422): never {sendJSON(['error'=>$msg],$code);}
function checkIt(bool $ok,string $msg): void {if(!$ok)problem($msg);}
function clean($v,int $size=90): string {
    checkIt(is_string($v) && mb_strlen(trim($v),'UTF-8') <= $size && trim($v)!=='' && !preg_match('/[\x00-\x1F\x7F]/',$v),'Please check the form fields.');
    return trim($v);
}
function zone($name): DateTimeZone {
    $name=clean($name);
    checkIt(in_array($name, DateTimeZone::listIdentifiers(DateTimeZone::ALL_WITH_BC),true) && ($name==='UTC' || str_contains($name,'/')), 'Choose an available time zone.');
    return new DateTimeZone($name);
}
function saveData(string $file,array $data): void {
    $out=json_encode($data, JSON_THROW_ON_ERROR|JSON_UNESCAPED_SLASHES);
    $tmp=$file.'.part';
    if(file_put_contents($tmp,$out)!==strlen($out) || !rename($tmp,$file)) throw new RuntimeException();
}
// Before the first change of each day, keep a copy of the schedule. Copies older than the last 14 are removed.
function saveSchedule(string $file,array $data): void {
    $dir=dirname($file).'/backups';
    if(!is_dir($dir) && !mkdir($dir,0700))throw new RuntimeException();
    $copy=$dir.'/schedule-'.gmdate('Y-m-d').'.json';
    if(is_file($file) && !is_file($copy)){
        if(!copy($file,$copy))throw new RuntimeException();
        foreach(array_slice(array_reverse(glob($dir.'/schedule-*.json')?:[]),14) as $old)@unlink($old);
    }
    saveData($file,$data);
}
// One visitor is one IPv4 address, or one IPv6 /64 network, because a single home is given a whole /64.
function visitor(): string {
    $raw=@inet_pton($_SERVER['REMOTE_ADDR']??'');
    return hash('sha256',$raw===false?'local':(strlen($raw)===16?substr($raw,0,8):$raw));
}
function lflWallEpoch(string $day,int $minutes,DateTimeZone $z): ?int {
    $value=$day.sprintf(' %02d:%02d',intdiv($minutes,60),$minutes%60);
    $dt=DateTimeImmutable::createFromFormat('!Y-m-d H:i',$value,$z);
    if(!$dt || $dt->format('Y-m-d H:i')!==$value) return null;
    // Ignore ambiguous wall times on the autumn clock change.
    $t=$dt->getTimestamp();
    foreach([-7200,-3600,-1800,1800,3600,7200] as $delta) {
        $other=$dt->setTimestamp($t+$delta);
        if($other->format('Y-m-d H:i')===$value)return null;
    }
    return $t;
}
function fits(array $items,int $start,int $minutes): bool {
    foreach($items as $b) if($b['at']<$start+$minutes*60 && $b['at']+$b['minutes']*60>$start)return false;
    return true;
}
function openTimes(array $state): array {
    $c=$state['config']; if(!$c['open'])return [];
    $z=zone($c['tz']); $today=new DateTimeImmutable('today',$z);
    $slots=[]; $cutoff=time()+$c['notice']*3600; $m=$c['minutes'];
    for($i=0;$i<42;$i++){
        $day=$today->modify("+$i days"); $date=$day->format('Y-m-d');
        if(in_array($date,$c['off'],true))continue;
        foreach($c['hours'] as [$dow,$a,$end]){
            if($dow!==(int)$day->format('w'))continue;
            for($j=$a;$j+$m<=$end;$j+=$m){
                $t=lflWallEpoch($date,$j,$z);
                if($t===null || $t<$cutoff || lflWallEpoch($date,$j+$m,$z)!==$t+$m*60)continue;
                if(fits($state['classes'],$t,$m)) $slots[]=$t;
            }
        }
    }
    sort($slots,SORT_NUMERIC); return $slots;
}
function settings(array $input): array {
    $tz=zone($input['tz']??null)->getName(); $m=$input['minutes']??null;
    checkIt(is_int($m) && $m>=10 && $m<=240,'Lesson length must be 10 to 240 minutes.');
    $lead=$input['notice']??null;
    checkIt(is_int($lead) && $lead>=0 && $lead<=168,'Choose a valid notice period.');
    $ranges=$input['hours']??null; $off=$input['off']??[];
    checkIt(is_array($ranges) && count($ranges)<=35 && is_array($off) && count($off)<=180,'Check the number of hours or days off.');
    $hours=[];
    foreach($ranges as $v){
        checkIt(is_array($v) && array_is_list($v) && count($v)===3 && count(array_filter($v,'is_int'))===3,'Check your hours.');
        [$d,$a,$b]=$v;
        checkIt($d>=0 && $d<7 && $a>=0 && $b<1440 && $b-$a>=$m,'Each time range must fit a full lesson within one day.');
        foreach($hours as [$w,$p,$q]) checkIt($d!==$w || $p>=$b || $q<=$a,'Two teaching hours overlap.');
        $hours[]=$v;
    }
    foreach($off as $day)checkIt(is_string($day)&&preg_match('/^\d{4}-\d{2}-\d{2}$/D',$day)===1,'Check your days off.');
    $open=($input['open']??false)===true;
    checkIt(!$open || count($hours)>0,'Add teaching hours before opening bookings.');
    return ['tz'=>$tz,'minutes'=>$m,'notice'=>$lead,'hours'=>$hours,'off'=>array_values(array_unique($off)),'open'=>$open];
}
function classData(array $in,bool $manual): array {
    $name=clean($in['name']??null);
    $parent=$manual && empty($in['parent'])?'':clean($in['parent']??null);
    $email=$manual && empty($in['email'])?'':clean($in['email']??null,180);
    checkIt($email==='' || filter_var($email,FILTER_VALIDATE_EMAIL)!==false,'Enter a valid email.');
    $zone=zone($in['zone']??null)->getName();
    return ['name'=>$name,'email'=>$email,'parent'=>$parent,'zone'=>$zone,'source'=>$manual?'Teacher':'Parent'];
}
try{
    $local=in_array($_SERVER['SERVER_NAME']??'', ['127.0.0.1','localhost','::1'],true);
    $tls=(!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS']!=='off') || ($_SERVER['SERVER_PORT']??'')==='443' || ($_SERVER['HTTP_X_FORWARDED_PROTO']??'')==='https';
    if(!$tls && !$local)problem('Open this page using HTTPS.',403);
    if($_SERVER['REQUEST_METHOD']!=='POST' || ($_SERVER['HTTP_X_SCHEDULE']??'')!=='1' || !str_starts_with($_SERVER['CONTENT_TYPE']??'','application/json'))problem('Invalid request.',403);
    if(isset($_SERVER['HTTP_ORIGIN']) && parse_url($_SERVER['HTTP_ORIGIN'],PHP_URL_HOST)!==parse_url('https://'.$_SERVER['HTTP_HOST'],PHP_URL_HOST))problem('Unexpected origin.',403);
    if((int)($_SERVER['CONTENT_LENGTH']??0)>16000)problem('Request too large.',413);
    $in=json_decode(file_get_contents('php://input',false,null,0,16001),true,8);
    if(!is_array($in))problem('Invalid request.');
    $op=$in['op']??'';
    $root=realpath($_SERVER['DOCUMENT_ROOT']);
    if(!$root || dirname($root)===$root)throw new RuntimeException();
    $dir=dirname($root).'/learnfunlife-private';
    umask(0077);
    if(!is_dir($dir) && !@mkdir($dir,0700) && !is_dir($dir)) throw new RuntimeException();
    if(!realpath($dir) || str_starts_with(realpath($dir).'/', $root.'/'))throw new RuntimeException();
    // The folder is already outside the public site. This also refuses it if the site's folder is ever changed.
    if(!is_file($dir.'/.htaccess'))file_put_contents($dir.'/.htaccess',"Require all denied\n");
    $file=$dir.'/schedule.json';
    $lock=fopen($dir.'/write.lock','c');
    if(!$lock || !flock($lock,LOCK_EX))throw new RuntimeException();
    // Serialise changes, including the availability recheck on every booking.
    $state=is_file($file)?json_decode(file_get_contents($file),true,32,JSON_THROW_ON_ERROR):[
        'config'=>['tz'=>'','minutes'=>45,'notice'=>2,'hours'=>[],'off'=>[],'open'=>false],
        'password'=>null,'rev'=>0,'classes'=>[]
    ];
    if(!is_array($state) || !isset($state['config'],$state['classes']))throw new RuntimeException();
    $keyfile=$dir.'/setup-code.txt';
    $ip=visitor();
    function throttle(string $kind,int $limit): void {
        global $dir,$ip;
        $file=$dir.'/limits.json'; $now=time();
        $a=is_file($file)?json_decode(file_get_contents($file),true,32,JSON_THROW_ON_ERROR):[];
        foreach($a as $k=>$entry)if($entry[0]<$now-900)unset($a[$k]);
        $k=$kind.$ip;
        if(!isset($a[$k]))$a[$k]=[$now,0];
        if(++$a[$k][1]>$limit)problem('Too many attempts. Please wait 15 minutes.',429);
        saveData($file,$a);
    }
    $teacher=!in_array($op,['slots','book'],true);
    if($teacher){
        // Sessions are kept with the bookings, not in the folder that the server's other sites use.
        $sessions=$dir.'/sessions'; $sid=$_COOKIE['LFLTeacher']??'';
        if(!is_dir($sessions) && !mkdir($sessions,0700))throw new RuntimeException();
        $known=is_string($sid) && preg_match('/^[A-Za-z0-9,-]{22,128}$/D',$sid)===1 && is_file($sessions.'/sess_'.$sid);
        if($known || $op==='login'){    // a visitor who never signs in leaves no file behind
            session_name('LFLTeacher');
            session_start(['save_path'=>$sessions,'gc_maxlifetime'=>21600,'gc_probability'=>1,'gc_divisor'=>20,'use_strict_mode'=>1,'cookie_httponly'=>1,'cookie_secure'=>$tls,'cookie_samesite'=>'Strict','cookie_path'=>rtrim(dirname($_SERVER['SCRIPT_NAME']),'/').'/','use_only_cookies'=>1]);
        }else $_SESSION=[];
        if($op==='logout'){$_SESSION=[];if($known)session_destroy();sendJSON(['ok'=>true]);}
        if(!$state['password'] && !is_file($keyfile)){
            if(file_put_contents($keyfile,bin2hex(random_bytes(12)))!==24)throw new RuntimeException();
        }
        if($op==='login'){
            throttle('login',10);
            $pw=$in['password']??'';
            checkIt(is_string($pw) && strlen($pw)<=72 && !str_contains($pw,"\0"),'Check your password.');
            if(!$state['password']){
                $secret=trim((string)file_get_contents($keyfile));
                if(strlen($secret)!==24 || !is_string($in['code']??null) || !hash_equals($secret,trim($in['code'])))problem('Check the setup code.',403);
                checkIt(strlen($pw)>=12,'Use a password of at least 12 characters.');
                $hash=password_hash($pw,PASSWORD_DEFAULT);
                if(!$hash)throw new RuntimeException();
                $state['password']=$hash;
                saveSchedule($file,$state);@unlink($keyfile);
            }else if(!password_verify($pw,$state['password']))problem('Check your password.',403);
            session_regenerate_id(true);
            $_SESSION['until']=time()+21600;
        }
        if(!$state['password'] || ($_SESSION['until']??0)<time()) sendJSON(['login'=>true,'setup'=>!$state['password']]);
        if(session_status()===PHP_SESSION_ACTIVE)session_write_close();
    }
    if($op==='slots'){
        sendJSON(['open'=>$state['config']['open'],'minutes'=>$state['config']['minutes'],'slots'=>openTimes($state)]);
    }
    if($op==='config'){
        if(($in['rev']??null)!==$state['rev'])problem('Your schedule has changed. Refresh before saving.',409);
        $state['config']=settings($in);
        $state['rev']++; saveSchedule($file,$state);
    }
    if($op==='book'||$op==='add'){
        $manual=$op==='add'; $job=classData($in,$manual);
        $c=$state['config']; $m=$c['minutes']; $times=[];
        if(!$manual){
            throttle('booking',12);
            $t=$in['at']??0;
            if(($in['minutes']??null)!==$m || !is_int($t) || !in_array($t,openTimes($state),true))problem('That time is no longer available. Choose a new time.',409);
            $times[]=$t;
        }else{
            $z=zone($c['tz']?:($in['home']??null)); $m=$in['minutes']??0;
            $n=$in['repeat']??1; $day=clean($in['day']??null); $a=$in['start']??null;
            checkIt(is_int($m)&&$m>=10&&$m<=240 && is_int($n)&&$n>=1&&$n<=26 && is_int($a)&&$a>=0&&$a<1440 && preg_match('/^\d{4}-\d{2}-\d{2}$/D',$day)===1,'Check the date and time.');
            checkIt(lflWallEpoch($day,$a,$z)!==null,'Check the date or choose a time away from a clock change.');
            $date=new DateTimeImmutable($day,$z);
            for($i=0;$i<$n;$i++){
                $t=lflWallEpoch($date->modify("+$i weeks")->format('Y-m-d'),$a,$z);
                checkIt($t!==null && $t>=time(),'Choose a future time away from a clock change.');
                $times[]=$t;
            }
        }
        foreach($times as $at){
            if(!fits($state['classes'],$at,$m))problem('A class overlaps that time. No changes were saved.',409);
            $item=$job+['at'=>$at,'minutes'=>$m,'id'=>bin2hex(random_bytes(12))];
            $state['classes'][]=$item;
        }
        saveSchedule($file,$state);
        if(!$manual)sendJSON(['ok'=>true,'id'=>$item['id']]);
    }
    if($op==='cancel'){
        $id=clean($in['id']??null);
        $state['classes']=array_values(array_filter($state['classes'],fn($e)=>$e['id']!==$id));
        saveSchedule($file,$state);
    }
    sendJSON(['config'=>$state['config'],'classes'=>$state['classes'],'rev'=>$state['rev']]);
}catch(Throwable $err){
    problem('The schedule is unavailable right now. Please try again later or contact your teacher.',500);
}

