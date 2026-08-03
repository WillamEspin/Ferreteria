<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;

class BrandPolicy
{
    public function update(User $user): Response
    {
        if ($user->hasPermissionTo('edit-brands')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para editar marcas.');
    }

    public function delete(User $user): Response
    {
        if ($user->hasPermissionTo('delete-brands')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para eliminar marcas.');
    }

    public function create(User $user): Response
    {
        if ($user->hasPermissionTo('create-brands')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para crear marcas.');
    }
}
