<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\TagRequest;
use App\Http\Resources\TagResource;
use App\Services\TagService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TagController extends BaseApiController
{
    public function __construct(
        protected TagService $tagService
    ) {}

    public function index(Request $request): JsonResponse
    {
        if ($request->has('type')) {
            $tags = $this->tagService->findByType($request->type);
            return $this->success(TagResource::collection($tags));
        }

        $tags = $this->tagService->all();
        return $this->success(TagResource::collection($tags));
    }

    public function show(int $id): JsonResponse
    {
        $tag = $this->tagService->find($id);
        if (!$tag) {
            return $this->error('Tag not found', 404);
        }
        $tag->loadCount('products');
        return $this->success(new TagResource($tag));
    }

    public function store(TagRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $tag = $this->tagService->create($validated);
        return $this->success(new TagResource($tag), 'Tag created', 201);
    }

    public function update(TagRequest $request, int $id): JsonResponse
    {
        $validated = $request->validated();

        $tag = $this->tagService->update($id, $validated);
        return $this->success(new TagResource($tag), 'Tag updated');
    }

    public function destroy(int $id): JsonResponse
    {
        $this->tagService->delete($id);
        return $this->success(null, 'Tag deleted');
    }
}
