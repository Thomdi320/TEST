<?php
session_start();
header('Content-Type: application/json');

$username = $_POST['username'];
$password = $_POST['password'];
$captcha = $_POST['captcha'];

// Simulate database check
$correctUsername = 'user';
$correctPassword = 'pass';
$correctCaptcha = $_SESSION['captcha'];

if ($username === $correctUsername && $password === $correctPassword && $captcha == $correctCaptcha) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false]);
}
?>
