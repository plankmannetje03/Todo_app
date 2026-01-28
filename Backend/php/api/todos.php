<?php
$servername = "db";
$username = "root";
$password = "rootpassword";
$database = "todo_app";

$conn = new mysqli($servername, $username, $password, $database);

if ($conn->connect_error) {
    die("Connection failed");
}

$sql = "SELECT * FROM Todos";
$result = $conn->query($sql);

$todos = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $todos[] = $row;
    }
}

header('Content-Type: application/json');
echo json_encode($todos);

$conn->close();

