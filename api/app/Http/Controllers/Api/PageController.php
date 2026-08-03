<?php

namespace App\Http\Controllers\Api;

use App\Http\Resources\PageResource;
use App\Services\PageService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PageController extends BaseApiController
{
    public function __construct(
        protected PageService $pageService
    ) {}

    public function index(): JsonResponse
    {
        $pages = $this->pageService->all();
        return $this->success(PageResource::collection($pages));
    }

    public function active(): JsonResponse
    {
        $pages = $this->pageService->getActive();
        return $this->success(PageResource::collection($pages));
    }

    public function home(): JsonResponse
    {
        $page = $this->pageService->getHomePage();
        if (!$page) {
            return $this->error('Home page not configured', 404);
        }
        return $this->success(new PageResource($page));
    }

    public function show(int $id): JsonResponse
    {
        $page = $this->pageService->find($id);
        if (!$page) {
            return $this->error('Page not found', 404);
        }
        return $this->success(new PageResource($page));
    }

    public function showBySlug(string $slug): JsonResponse
    {
        $page = $this->pageService->findBySlug($slug);
        if (!$page) {
            return $this->error('Page not found', 404);
        }
        return $this->success(new PageResource($page));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|unique:pages',
            'description' => 'nullable|string',
            'components' => 'nullable|array',
            'is_home' => 'boolean',
            'is_active' => 'boolean',
            'is_template' => 'boolean',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            'meta_keywords' => 'nullable|string',
        ]);

        $page = $this->pageService->create($validated);
        return $this->success(new PageResource($page), 'Page created', 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'string|max:255',
            'slug' => 'string|unique:pages,slug,' . $id,
            'description' => 'nullable|string',
            'components' => 'nullable|array',
            'is_home' => 'boolean',
            'is_active' => 'boolean',
            'is_template' => 'boolean',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            'meta_keywords' => 'nullable|string',
        ]);

        $page = $this->pageService->update($id, $validated);
        return $this->success(new PageResource($page), 'Page updated');
    }

    public function updateBySlug(Request $request, string $slug): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'components' => 'nullable|array',
            'is_active' => 'boolean',
        ]);

        $page = $this->pageService->findBySlug($slug);

        if ($page) {
            $page = $this->pageService->update($page->id, $validated);
        } else {
            $page = $this->pageService->create(array_merge($validated, [
                'slug' => $slug,
                'title' => $validated['title'] ?? ucfirst(str_replace('-', ' ', $slug)),
                'is_active' => true,
            ]));
        }

        return $this->success(new PageResource($page), $page->wasRecentlyCreated ? 'Page created' : 'Page updated');
    }

    public function saveComponents(Request $request, int $id): JsonResponse
    {
        $request->validate(['components' => 'required|array']);
        $page = $this->pageService->saveComponents($id, $request->components);
        return $this->success(new PageResource($page), 'Components saved');
    }

    public function destroy(int $id): JsonResponse
    {
        $this->pageService->delete($id);
        return $this->success(null, 'Page deleted');
    }

    public function duplicate(int $id): JsonResponse
    {
        $original = $this->pageService->find($id);
        if (!$original) {
            return $this->error('Page not found', 404);
        }

        $copy = $this->pageService->create([
            'title' => $original->title . ' (Copy)',
            'slug' => $original->slug . '-copy-' . uniqid(),
            'components' => $original->components,
            'is_active' => false,
        ]);

        return $this->success(new PageResource($copy), 'Page duplicated', 201);
    }
}
