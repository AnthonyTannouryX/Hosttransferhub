<?php

namespace App\Repositories;

use App\Models\User;
use App\Models\AgentStore;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AuthRepository
{
    public function createUser(array $data): User
    {
        return User::create([
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'phone' => $data['phone'],
            'user_type' => $data['user_type'],
            'status' => 'pending',
            'email_verified' => false,
            'admin_approved' => $data['user_type'] === 'agent' ? false : true,
        ]);
    }

    public function createAgentStore(array $data, string $userId): AgentStore
    {
        return AgentStore::create([
            'user_id' => $userId,
            'store_name' => $data['store_name'],
            'address' => $data['address'],
            'city' => $data['city'],
            'country' => $data['country'],
            'latitude' => $data['latitude'] ?? null,
            'longitude' => $data['longitude'] ?? null,
            'phone' => $data['store_phone'] ?? $data['phone'],
            'status' => 'pending',
        ]);
    }

    public function findUserByEmail(string $email): ?User
    {
        return User::where('email', $email)->first();
    }

    public function findUserById(string $id): ?User
    {
        return User::find($id);
    }

    public function updateUser(User $user, array $data): bool
    {
        return $user->update($data);
    }

    public function verifyUserEmail(User $user): bool
    {
        return $user->update([
            'email_verified' => true,
            'status' => 'active'
        ]);
    }

    public function approveAgent(User $user): bool
    {
        return $user->update([
            'admin_approved' => true,
            'status' => 'active'
        ]);
    }

    public function getUserWithAgentStore(string $userId): ?User
    {
        return User::with('agentStores')->find($userId);
    }
}
