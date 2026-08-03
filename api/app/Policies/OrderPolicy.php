<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Order;
use Illuminate\Auth\Access\Response;

class OrderPolicy
{
    public function update(User $user, Order $order): Response
    {
        // Admin con permisos puede actualizar cualquier pedido
        if ($user->hasPermissionTo('edit-orders') || $user->hasPermissionTo('manage-orders')) {
            return Response::allow();
        }

        // El cliente solo puede actualizar su propio pedido
        if ($order->customer()->is($user)) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para actualizar este pedido.');
    }

    public function delete(User $user, Order $order): Response
    {
        // Solo admins con permiso pueden eliminar
        if ($user->hasPermissionTo('delete-orders')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para eliminar este pedido.');
    }

    public function cancel(User $user, Order $order): Response
    {
        // Admins con permiso o el cliente del pedido pueden cancelarlo
        if ($user->hasPermissionTo('cancel-orders') || $user->hasPermissionTo('manage-orders')) {
            return Response::allow();
        }

        if ($order->customer()->is($user) && $order->status === 'pending') {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para cancelar este pedido.');
    }
}
