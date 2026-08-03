<!DOCTYPE html>
<html>
<head><title>Verifica tu correo</title></head>
<body style="font-family: sans-serif; padding: 24px;">
    <h1>¡Hola, <?php echo e($customer->name); ?>!</h1>
    <p>Gracias por registrarte. Por favor verifica tu correo electrónico haciendo clic en el siguiente enlace:</p>
    <p><a href="<?php echo e($url); ?>" style="display: inline-block; padding: 12px 24px; background: #ff6f00; color: #fff; text-decoration: none; border-radius: 6px;">Verificar correo</a></p>
    <p>Si no creaste una cuenta, ignora este mensaje.</p>
</body>
</html>
<?php /**PATH /Users/willam/FERRETERIA/api/resources/views/emails/verify-customer.blade.php ENDPATH**/ ?>