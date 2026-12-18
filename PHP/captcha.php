<?php
session_start();
header('Content-Type: image/png');

$text = rand(1000, 9999);
$_SESSION['captcha'] = $text;

$image = imagecreatetruecolor(100, 50);
$backgroundColor = imagecolorallocate($image, 255, 255, 255);
$textColor = imagecolorallocate($image, 0, 0, 0);

imagefilledrectangle($image, 0, 0, 100, 50, $backgroundColor);
imagestring($image, 5, 30, 15, $text, $textColor);

imagepng($image);
imagedestroy($image);
?>
