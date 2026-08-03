<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Services\UserService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends BaseApiController
{
    public function __construct(
        protected UserService $userService
    ) {}

    public function index(Request $request): JsonResponse
    {
        if ($request->has('search')) {
            $users = $this->userService->search($request->search);
            return $this->success(UserResource::collection($users));
        }

        $users = $this->userService->all();
        return $this->success(UserResource::collection($users));
    }

    public function store(UserRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $validated['password'] = Hash::make($validated['password']);
        $user = $this->userService->create($validated);

        if (!empty($validated['role'])) {
            $this->syncRole($user, $validated['role']);
        }

        return $this->success(new UserResource($user->fresh('roles')), 'Usuario creado', 201);
    }

    public function show(int $id): JsonResponse
    {
        $user = $this->userService->find($id);
        if (!$user) {
            return $this->error('Usuario no encontrado', 404);
        }
        return $this->success(new UserResource($user));
    }

    public function update(UserRequest $request, int $id): JsonResponse
    {
        $validated = $request->validated();

        if (empty($validated['password'])) {
            unset($validated['password']);
        } else {
            $validated['password'] = Hash::make($validated['password']);
        }

        $user = $this->userService->update($id, $validated);

        if (array_key_exists('role', $validated)) {
            $this->syncRole($user, $validated['role']);
        }

        return $this->success(new UserResource($user->fresh('roles')), 'Usuario actualizado');
    }

    public function toggleActive(int $id): JsonResponse
    {
        $user = $this->userService->find($id);
        if (!$user) {
            return $this->error('Usuario no encontrado', 404);
        }

        $user->update(['is_active' => !$user->is_active]);

        return $this->success(new UserResource($user->fresh('roles')), $user->is_active ? 'Usuario activado' : 'Usuario bloqueado');
    }

    public function uploadAvatar(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|image|mimes:png,jpg,jpeg,svg,webp|max:2048',
        ]);

        $file = $request->file('file');
        $filename = 'avatar-' . time() . '-' . \Illuminate\Support\Str::random(6) . '.' . $file->extension();
        $path = $file->storeAs('uploads/users', $filename, 'public');

        return $this->success(['url' => asset('storage/' . $path)], 'Avatar subido');
    }

    public function destroy(int $id): JsonResponse
    {
        $user = $this->userService->find($id);
        if (!$user) {
            return $this->error('Usuario no encontrado', 404);
        }

        if ($user->id === auth()->id()) {
            return $this->error('No puedes eliminar tu propio usuario', 403);
        }

        $this->userService->delete($id);
        return $this->success(null, 'Usuario eliminado');
    }

    protected function syncRole($user, string $role): void
    {
        $role = \Spatie\Permission\Models\Role::findByName($role, 'web');
        if (!$role) {
            return;
        }
        $user->syncRoles([$role]);
    }
}
