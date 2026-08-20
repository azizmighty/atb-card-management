<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Account extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'client_id',
        'account_number',
        'currency',
        'opening_date',
        'status',
    ];

    protected $casts = [
        'opening_date' => 'date',
    ];

    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function cards()
    {
        return $this->hasMany(Card::class);
    }
}
