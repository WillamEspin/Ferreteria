<?php

namespace App\Http\Controllers\Api;

use App\Models\Order;
use App\Models\Product;
use App\Models\Customer;
use App\Models\Category;
use App\Models\Brand;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DashboardController extends BaseApiController
{
    public function stats(): JsonResponse
    {
        $now = Carbon::now();
        $startOfMonth = $now->copy()->startOfMonth();
        $startOfLastMonth = $now->copy()->subMonth()->startOfMonth();
        $endOfLastMonth = $now->copy()->subMonth()->endOfMonth();

        $totalOrders = Order::count();
        $monthlyOrders = Order::where('created_at', '>=', $startOfMonth)->count();
        $lastMonthOrders = Order::whereBetween('created_at', [$startOfLastMonth, $endOfLastMonth])->count();

        $totalRevenue = (float) Order::where('status', '!=', 'cancelled')->sum('total');
        $monthlyRevenue = (float) Order::where('status', '!=', 'cancelled')
            ->where('created_at', '>=', $startOfMonth)->sum('total');
        $lastMonthRevenue = (float) Order::where('status', '!=', 'cancelled')
            ->whereBetween('created_at', [$startOfLastMonth, $endOfLastMonth])->sum('total');

        $totalProducts = Product::count();
        $totalCustomers = Customer::count();
        $newCustomersMonth = Customer::where('created_at', '>=', $startOfMonth)->count();

        $ordersByStatus = Order::select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->pluck('count', 'status');

        $pendingOrders = $ordersByStatus['pending'] ?? 0;
        $processingOrders = $ordersByStatus['processing'] ?? 0;
        $shippedOrders = $ordersByStatus['shipped'] ?? 0;
        $deliveredOrders = $ordersByStatus['delivered'] ?? 0;
        $cancelledOrders = $ordersByStatus['cancelled'] ?? 0;

        $lowStockProducts = Product::where('stock', '<=', DB::raw('min_stock'))
            ->where('stock', '>', 0)
            ->count();

        $outOfStockProducts = Product::where('stock', '<=', 0)->count();

        $monthlyRevenueChange = $lastMonthRevenue > 0
            ? round((($monthlyRevenue - $lastMonthRevenue) / $lastMonthRevenue) * 100, 1)
            : 0;

        $monthlyOrdersChange = $lastMonthOrders > 0
            ? round((($monthlyOrders - $lastMonthOrders) / $lastMonthOrders) * 100, 1)
            : 0;

        $avgOrderValue = $totalOrders > 0 ? round($totalRevenue / $totalOrders, 2) : 0;

        return $this->success([
            'summary' => [
                'total_revenue' => $totalRevenue,
                'monthly_revenue' => $monthlyRevenue,
                'revenue_change' => $monthlyRevenueChange,
                'total_orders' => $totalOrders,
                'monthly_orders' => $monthlyOrders,
                'orders_change' => $monthlyOrdersChange,
                'total_products' => $totalProducts,
                'total_customers' => $totalCustomers,
                'new_customers_month' => $newCustomersMonth,
                'avg_order_value' => $avgOrderValue,
            ],
            'orders_by_status' => [
                'pending' => $pendingOrders,
                'processing' => $processingOrders,
                'shipped' => $shippedOrders,
                'delivered' => $deliveredOrders,
                'cancelled' => $cancelledOrders,
            ],
            'inventory' => [
                'low_stock' => $lowStockProducts,
                'out_of_stock' => $outOfStockProducts,
            ],
        ]);
    }

    public function recentOrders(): JsonResponse
    {
        $orders = Order::with('customer')
            ->orderByDesc('created_at')
            ->limit(10)
            ->get();

        return $this->success($orders->map(fn($o) => [
            'id' => $o->id,
            'order_number' => $o->order_number,
            'customer_name' => $o->customer?->name ?? 'N/A',
            'status' => $o->status,
            'total' => (float) $o->total,
            'created_at' => $o->created_at,
        ]));
    }

    public function topProducts(): JsonResponse
    {
        $products = Product::with('category', 'brand')
            ->orderByDesc('created_at')
            ->limit(10)
            ->get();

        return $this->success($products->map(fn($p) => [
            'id' => $p->id,
            'name' => $p->name,
            'sku' => $p->sku,
            'price' => (float) $p->price,
            'stock' => $p->stock,
            'category' => $p->category?->name ?? 'N/A',
            'brand' => $p->brand?->name ?? 'N/A',
            'status' => $p->status,
        ]));
    }

    public function salesChart(): JsonResponse
    {
        $salesData = Order::select(
            DB::raw("to_char(created_at, 'Mon') as month"),
            DB::raw('EXTRACT(YEAR FROM created_at) as year'),
            DB::raw('COALESCE(SUM(total), 0) as revenue'),
            DB::raw('COUNT(*) as count')
        )
        ->where('status', '!=', 'cancelled')
        ->where('created_at', '>=', Carbon::now()->subMonths(11)->startOfMonth())
        ->groupBy('year', 'month')
        ->orderByRaw('MIN(created_at)')
        ->get();

        $monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        $result = [];
        for ($i = 11; $i >= 0; $i--) {
            $date = Carbon::now()->subMonths($i);
            $monthName = $monthNames[$date->month - 1];
            $found = $salesData->firstWhere('month', $date->format('Mon'));
            $result[] = [
                'month' => $monthName,
                'revenue' => (float) ($found?->revenue ?? 0),
                'orders' => (int) ($found?->count ?? 0),
            ];
        }

        return $this->success($result);
    }

    public function weeklyOrders(): JsonResponse
    {
        $startDate = Carbon::now()->subDays(6)->startOfDay();

        $ordersData = Order::select(
            DB::raw("DATE(created_at) as date"),
            DB::raw("COALESCE(SUM(CASE WHEN status != 'cancelled' THEN total ELSE 0 END), 0) as revenue"),
            DB::raw('COUNT(*) as count')
        )
        ->where('created_at', '>=', $startDate)
        ->groupBy('date')
        ->orderBy('date')
        ->get()
        ->keyBy('date');

        $result = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i);
            $dateStr = $date->format('Y-m-d');
            $found = $ordersData->get($dateStr);
            $result[] = [
                'day' => $date->format('D'),
                'date' => $dateStr,
                'count' => (int) ($found?->count ?? 0),
                'revenue' => (float) ($found?->revenue ?? 0),
            ];
        }

        return $this->success($result);
    }
}
