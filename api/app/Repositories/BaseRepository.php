<?php

namespace App\Repositories;

use App\Repositories\Contracts\BaseRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Pagination\LengthAwarePaginator;

abstract class BaseRepository implements BaseRepositoryInterface
{
    protected Model $model;
    protected array $with = [];

    public function __construct(Model $model)
    {
        $this->model = $model;
    }

    public function all(array $columns = ['*']): Collection
    {
        return $this->model->with($this->with)->get($columns);
    }

    public function paginate(int $perPage = 15, array $columns = ['*']): LengthAwarePaginator
    {
        return $this->model->with($this->with)->paginate($perPage, $columns);
    }

    public function find(int $id, array $columns = ['*']): ?Model
    {
        return $this->model->with($this->with)->find($id, $columns);
    }

    public function findByField(string $field, mixed $value, array $columns = ['*']): Collection
    {
        return $this->model->with($this->with)->where($field, '=', $value)->get($columns);
    }

    public function findWhere(array $where, array $columns = ['*']): Collection
    {
        return $this->model->with($this->with)->where($where)->get($columns);
    }

    public function create(array $data): Model
    {
        return $this->model->create($data);
    }

    public function update(int $id, array $data): Model
    {
        $record = $this->find($id);
        if (!$record) {
            throw new \Illuminate\Database\Eloquent\ModelNotFoundException("Record not found");
        }
        $record->update($data);
        return $record->fresh();
    }

    public function delete(int $id): bool
    {
        $record = $this->find($id);
        if (!$record) {
            throw new \Illuminate\Database\Eloquent\ModelNotFoundException("Record not found");
        }
        return $record->delete();
    }

    public function with(array $relations): static
    {
        $this->with = $relations;
        return $this;
    }
}
