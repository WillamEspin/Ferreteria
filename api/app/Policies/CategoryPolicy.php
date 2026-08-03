<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Category;
use Illuminate\Auth\Access\Response;

class CategoryPolicy
{
    public function update(User $user, Category $category): Response
    {
        if ($user->hasPermissionTo('edit-categories')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para editar categorías.');
    }

    public function delete(User $user, Category $category): Response
    {
        if ($user->hasPermissionTo('delete-categories')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para eliminar categorías.');
    }

    public function create(User $user): Response
    {
        if ($user->hasPermissionTo('create-categories')) {
            return Response::allow();
        }

        return Response::deny('No tienes permiso para crear categorías.');
    }
}
