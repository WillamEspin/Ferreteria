<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirmación de Pedido</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: #ff6f00; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0;">¡Pedido Confirmado!</h1>
    </div>
    <div style="background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-top: none; border-radius: 0 0 8px 8px;">
        <p>Hola,</p>
        <p>Tu pedido ha sido registrado exitosamente.</p>

        <table style="width: 100%; margin-bottom: 20px;">
            <tr>
                <td><strong>Número de Pedido:</strong></td>
                <td><?php echo e($order->number); ?></td>
            </tr>
            <tr>
                <td><strong>Fecha:</strong></td>
                <td><?php echo e($order->created_at->format('d/m/Y H:i')); ?></td>
            </tr>
            <tr>
                <td><strong>Estado:</strong></td>
                <td><?php echo e(ucfirst($order->status)); ?></td>
            </tr>
            <tr>
                <td><strong>Total:</strong></td>
                <td>$<?php echo e(number_format($order->total, 2)); ?></td>
            </tr>
        </table>

        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 8px;">Productos</h3>
        <table style="width: 100%; border-collapse: collapse;">
            <thead>
                <tr style="background: #eee;">
                    <th style="padding: 8px; text-align: left;">Producto</th>
                    <th style="padding: 8px; text-align: center;">Cantidad</th>
                    <th style="padding: 8px; text-align: right;">Precio</th>
                    <th style="padding: 8px; text-align: right;">Subtotal</th>
                </tr>
            </thead>
            <tbody>
                <?php $__currentLoopData = $order->items; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $item): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 8px;"><?php echo e($item->product->name ?? 'Producto'); ?></td>
                    <td style="padding: 8px; text-align: center;"><?php echo e($item->quantity); ?></td>
                    <td style="padding: 8px; text-align: right;">$<?php echo e(number_format($item->price, 2)); ?></td>
                    <td style="padding: 8px; text-align: right;">$<?php echo e(number_format($item->price * $item->quantity, 2)); ?></td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </tbody>
            <tfoot>
                <tr>
                    <td colspan="3" style="padding: 8px; text-align: right;"><strong>Total</strong></td>
                    <td style="padding: 8px; text-align: right;"><strong>$<?php echo e(number_format($order->total, 2)); ?></strong></td>
                </tr>
            </tfoot>
        </table>

        <?php if($order->shipping_address): ?>
        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 8px; margin-top: 20px;">Dirección de Envío</h3>
        <p>
            <?php echo e($order->shipping_address['name'] ?? ''); ?><br>
            <?php echo e($order->shipping_address['address'] ?? ''); ?><br>
            <?php echo e($order->shipping_address['city'] ?? ''); ?>, <?php echo e($order->shipping_address['state'] ?? ''); ?><br>
            CP: <?php echo e($order->shipping_address['zipcode'] ?? ''); ?>

        </p>
        <?php endif; ?>

        <p style="margin-top: 20px; color: #666; font-size: 14px;">Gracias por tu compra. Te notificaremos cuando tu pedido sea enviado.</p>
    </div>
</body>
</html>
<?php /**PATH /Users/willam/FERRETERIA/api/resources/views/emails/order-confirmation.blade.php ENDPATH**/ ?>