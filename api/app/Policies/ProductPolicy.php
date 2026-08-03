<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Product;
use Illuminate\Auth\Access\Response;

class ProductPolicy
{
    public function update(User $user, Product $product): Response
    {
        if ($user->hasPermissionTo('edit-products')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para editar productos.');
    }

    public function delete(User $user, Product $product): Response
    {
        if ($user->hasPermissionTo('delete-products')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para eliminar productos.');
    }

    public function create(User $user): Response
    {
        if ($user->hasPermissionTo('create-products')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para crear productos.');
    }
}
