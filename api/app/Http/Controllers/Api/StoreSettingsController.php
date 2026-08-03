<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\StoreSettingRequest;
use App\Models\StoreSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StoreSettingsController extends BaseApiController
{
    public function show(string $key): JsonResponse
    {
        $setting = StoreSetting::where('key', $key)->first();

        if (!$setting && $key === 'floating-buttons') {
            return $this->success([
                'enabled' => true,
                'orientation' => 'vertical',
                'buttons' => [
                    [
                        'type' => 'whatsapp',
                        'label' => 'WhatsApp',
                        'value' => '525551234567',
                        'message' => 'Hola, ¿en qué podemos ayudarte?',
                        'color' => '#25D366',
                    ],
                ],
            ]);
        }

        if (!$setting && $key === 'footer') {
            return $this->success([
                'background_color' => '#111827',
                'text_color' => '#d1d5db',
                'title_color' => '#ffffff',
                'link_color' => '#9ca3af',
                'link_hover_color' => '#ff6f00',
                'font_family' => 'Inter, system-ui, sans-serif',
                'columns' => [],
                'copyright_text' => '© ' . date('Y') . ' Ferretería. Todos los derechos reservados.',
                'show_copyright' => true,
            ]);
        }

        if (!$setting) {
            return $this->error('Setting not found', 404);
        }

        $value = $setting->value;
        if ($key === 'header') {
            $value = $this->normalizeHeaderNavigation($value);
        }

        return $this->success($value);
    }

    public function update(StoreSettingRequest $request, string $key): JsonResponse
    {
        $validated = $request->validated();

        $value = $validated['value'];
        if ($key === 'header') {
            $value = $this->normalizeHeaderNavigation($value);
        }

        $setting = StoreSetting::updateOrCreate(
            ['key' => $key],
            ['value' => $value]
        );

        return $this->success($setting->fresh()->value, 'Setting updated');
    }

    private function normalizeHeaderNavigation(array $value): array
    {
        $navigation = $value['navigation'] ?? [];

        $hasProducts = collect($navigation)->contains(function ($item) {
            return trim((string)($item['link'] ?? '')) === '/products'
                || strtolower((string)($item['slug'] ?? '')) === 'productos'
                || strtolower((string)($item['label'] ?? '')) === 'productos';
        });

        if (!$hasProducts) {
            $navigation[] = [
                'label' => 'Productos',
                'slug' => 'productos',
                'link' => '/products',
                'order' => count($navigation),
            ];
        }

        $value['navigation'] = array_values($navigation);

        return $value;
    }

    public function uploadLogo(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|image|mimes:png,jpg,jpeg,svg,webp|max:2048',
        ]);

        $file = $request->file('file');
        $filename = 'logo-' . time() . '.' . $file->extension();
        $path = $file->storeAs('uploads/store', $filename, 'public');

        $url = asset('storage/' . $path);

        return $this->success(['url' => $url], 'Logo uploaded');
    }

    public function deleteLogo(): JsonResponse
    {
        $setting = StoreSetting::where('key', 'header')->first();
        if ($setting && isset($setting->value['logo']['url'])) {
            $oldUrl = $setting->value['logo']['url'];
            $oldPath = parse_url($oldUrl, PHP_URL_PATH);
            $relativePath = ltrim(str_replace('/storage/', '', $oldPath), '/');
            if ($relativePath && \Storage::disk('public')->exists($relativePath)) {
                \Storage::disk('public')->delete($relativePath);
            }
            $value = $setting->value;
            $value['logo']['url'] = '';
            $setting->update(['value' => $value]);
        }

        return $this->success(['url' => ''], 'Logo deleted');
    }

    public function showPage(string $slug): JsonResponse
    {
        $setting = StoreSetting::where('key', 'page:' . $slug)->first();
        if (!$setting) {
            return $this->success([
                'slug' => $slug,
                'title' => '',
                'content' => '',
                'layout' => 'full-width',
                'css' => '',
                'sections' => [],
            ]);
        }
        return $this->success($setting->value);
    }

    public function updatePage(Request $request, string $slug): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'content' => 'nullable|string',
            'layout' => 'nullable|string|in:full-width,boxed',
            'css' => 'nullable|string',
            'sections' => 'nullable|array',
            'sections.*.id' => 'nullable|string',
            'sections.*.type' => 'nullable|string',
            'sections.*.content' => 'nullable|string',
            'sections.*.size' => 'nullable|string',
            'sections.*.align' => 'nullable|string',
            'sections.*.bg_color' => 'nullable|string',
            'sections.*.text_color' => 'nullable|string',
            'sections.*.padding' => 'nullable|string',
        ]);

        $data = [
            'slug' => $slug,
            'title' => $validated['title'] ?? '',
            'content' => $validated['content'] ?? '',
            'layout' => $validated['layout'] ?? 'full-width',
            'css' => $validated['css'] ?? '',
            'sections' => $validated['sections'] ?? [],
        ];

        $setting = StoreSetting::updateOrCreate(
            ['key' => 'page:' . $slug],
            ['value' => $data]
        );

        return $this->success($setting->value, 'Page saved');
    }

    public function deletePage(string $slug): JsonResponse
    {
        StoreSetting::where('key', 'page:' . $slug)->delete();

        $page = \App\Models\Page::where('slug', $slug)->first();
        if ($page) {
            $page->delete();
        }

        return $this->success(['slug' => $slug], 'Page deleted');
    }

    public function allPages(): JsonResponse
    {
        $header = StoreSetting::where('key', 'header')->first();
        $navItems = $header ? ($header->value['navigation'] ?? []) : [];

        $result = [];
        foreach ($navItems as $item) {
            $slug = $item['slug'] ?? \Illuminate\Support\Str::slug($item['label']);
            $pageSetting = StoreSetting::where('key', 'page:' . $slug)->first();
            $result[] = [
                'slug' => $slug,
                'label' => $item['label'],
                'link' => $item['link'] ?? '/page/' . $slug,
                'order' => $item['order'] ?? 0,
                'has_content' => $pageSetting && !empty($pageSetting->value['content'] ?? ''),
                'title' => $pageSetting->value['title'] ?? $item['label'] ?? '',
            ];
        }

        usort($result, fn($a, $b) => ($a['order'] ?? 0) - ($b['order'] ?? 0));

        return $this->success($result);
    }
}
