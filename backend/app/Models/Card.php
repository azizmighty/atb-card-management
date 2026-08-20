<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Card extends Model
{
    use HasFactory;

    const CREATED_AT = 'received_at';
    const UPDATED_AT = 'updated_at';

    protected $fillable = [
        'client_id',
        'account_id',
        'card_number_masked',
        'card_number_hash',
        'brand',
        'type',
        'category',
        'issue_date',
        'expiry_date',
        'status',
        'agency_id',
        'cabinet_id',
        'drawer_id',
        'row_letter',
        'col_number',
        'assigned_agent_id',
        'received_at',
        'delivered_at',
    ];

    protected $casts = [
        'issue_date' => 'date',
        'expiry_date' => 'date',
        'received_at' => 'datetime',
        'delivered_at' => 'datetime',
    ];

    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function account()
    {
        return $this->belongsTo(Account::class);
    }

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }

    public function cabinet()
    {
        return $this->belongsTo(Cabinet::class);
    }

    public function drawer()
    {
        return $this->belongsTo(Drawer::class);
    }

    public function assignedAgent()
    {
        return $this->belongsTo(User::class, 'assigned_agent_id');
    }

    public function movements()
    {
        return $this->hasMany(Movement::class);
    }
}
