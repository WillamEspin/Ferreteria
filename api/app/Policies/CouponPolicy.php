<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Coupon;
use Illuminate\Auth\Access\Response;

class CouponPolicy
{
    public function update(User $user, Coupon $coupon): Response
    {
        if ($user->hasPermissionTo('edit-coupons')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para editar cupones.');
    }

    public function delete(User $user, Coupon $coupon): Response
    {
        if ($user->hasPermissionTo('delete-coupons')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para eliminar cupones.');
    }

    public function create(User $user): Response
    {
        if ($user->hasPermissionTo('create-coupons')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para crear cupones.');
    }
}
