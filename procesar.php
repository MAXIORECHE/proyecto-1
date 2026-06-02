<?php

$titulo = htmlspecialchars($_POST['titulo']);
$descripcion = htmlspecialchars($_POST['descripcion']);

echo "<h1>Incidente Registrado</h1>";

echo "<p>Titulo: $titulo</p>";

echo "<p>Descripcion: $descripcion</p>";

?>