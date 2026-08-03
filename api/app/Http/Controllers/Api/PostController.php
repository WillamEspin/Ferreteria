<?php

namespace App\Http\Controllers\Api;

use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PostController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $perPage = $request->get('per_page', 15);
        $posts = Post::published()->latest('published_at')->paginate($perPage);

        return $this->paginated(
            $posts->through(fn ($post) => new PostResource($post))
        );
    }

    public function show(int $id): JsonResponse
    {
        $post = Post::published()->find($id);
        if (!$post) {
            return $this->error('Post not found', 404);
        }
        return $this->success(new PostResource($post));
    }

    public function showBySlug(string $slug): JsonResponse
    {
        $post = Post::published()->where('slug', $slug)->first();
        if (!$post) {
            return $this->error('Post not found', 404);
        }
        return $this->success(new PostResource($post));
    }

    public function adminIndex(Request $request): JsonResponse
    {
        $perPage = $request->get('per_page', 15);
        $posts = Post::latest()->paginate($perPage);

        return $this->paginated(
            $posts->through(fn ($post) => new PostResource($post))
        );
    }

    public function adminShow(int $id): JsonResponse
    {
        $post = Post::find($id);
        if (!$post) {
            return $this->error('Post not found', 404);
        }
        return $this->success(new PostResource($post));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|unique:posts',
            'excerpt' => 'nullable|string',
            'content' => 'nullable|string',
            'featured_image' => 'nullable|string',
            'author' => 'nullable|string|max:255',
            'status' => 'required|in:draft,published',
            'published_at' => 'nullable|date',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
        ]);

        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['title']);
        $validated['published_at'] = $validated['published_at'] ?? now();
        $validated['created_by'] = $request->user()?->id;

        $post = Post::create($validated);

        return $this->success(new PostResource($post), 'Post created', 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $post = Post::find($id);
        if (!$post) {
            return $this->error('Post not found', 404);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|unique:posts,slug,' . $id,
            'excerpt' => 'nullable|string',
            'content' => 'nullable|string',
            'featured_image' => 'nullable|string',
            'author' => 'nullable|string|max:255',
            'status' => 'sometimes|in:draft,published',
            'published_at' => 'nullable|date',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
        ]);

        $validated['slug'] = $validated['slug'] ?? $post->slug;
        $post->update($validated);

        return $this->success(new PostResource($post), 'Post updated');
    }

    public function destroy(int $id): JsonResponse
    {
        $post = Post::find($id);
        if (!$post) {
            return $this->error('Post not found', 404);
        }
        $post->delete();

        return $this->success(null, 'Post deleted');
    }
}
