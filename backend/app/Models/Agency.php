<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Agency extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'name',
        'address',
        'city',
        'phone',
        'manager',
        'latitude',
        'longitude',
        'status',
    ];

    protected $casts = [
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
    ];

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function cabinets()
    {
        return $this->hasMany(Cabinet::class);
    }

    public function clients()
    {
        return $this->hasMany(Client::class);
    }

    public function cards()
    {
        return $this->hasMany(Card::class);
    }
}
