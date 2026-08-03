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
                <td>{{ $order->number }}</td>
            </tr>
            <tr>
                <td><strong>Fecha:</strong></td>
                <td>{{ $order->created_at->format('d/m/Y H:i') }}</td>
            </tr>
            <tr>
                <td><strong>Estado:</strong></td>
                <td>{{ ucfirst($order->status) }}</td>
            </tr>
            <tr>
                <td><strong>Total:</strong></td>
                <td>${{ number_format($order->total, 2) }}</td>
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
                @foreach($order->items as $item)
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 8px;">{{ $item->product->name ?? 'Producto' }}</td>
                    <td style="padding: 8px; text-align: center;">{{ $item->quantity }}</td>
                    <td style="padding: 8px; text-align: right;">${{ number_format($item->price, 2) }}</td>
                    <td style="padding: 8px; text-align: right;">${{ number_format($item->price * $item->quantity, 2) }}</td>
                </tr>
                @endforeach
            </tbody>
            <tfoot>
                <tr>
                    <td colspan="3" style="padding: 8px; text-align: right;"><strong>Total</strong></td>
                    <td style="padding: 8px; text-align: right;"><strong>${{ number_format($order->total, 2) }}</strong></td>
                </tr>
            </tfoot>
        </table>

        @if($order->shipping_address)
        <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 8px; margin-top: 20px;">Dirección de Envío</h3>
        <p>
            {{ $order->shipping_address['name'] ?? '' }}<br>
            {{ $order->shipping_address['address'] ?? '' }}<br>
            {{ $order->shipping_address['city'] ?? '' }}, {{ $order->shipping_address['state'] ?? '' }}<br>
            CP: {{ $order->shipping_address['zipcode'] ?? '' }}
        </p>
        @endif

        <p style="margin-top: 20px; color: #666; font-size: 14px;">Gracias por tu compra. Te notificaremos cuando tu pedido sea enviado.</p>
    </div>
</body>
</html>
