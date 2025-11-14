#!/bin/bash

# Audit Engine API - cURL Examples
# Set your base URL
BASE_URL="${BASE_URL:-http://localhost:3000}"

echo "🚀 Audit Engine API Examples"
echo "Base URL: $BASE_URL"
echo ""

# Health Check
echo "1. Health Check"
curl -X GET "$BASE_URL/health" \
  -H "Content-Type: application/json"
echo -e "\n\n"

# Create Audit Log (POST)
echo "2. Create Audit Log"
curl -X POST "$BASE_URL/audit/logs" \
  -H "Content-Type: application/json" \
  -d '{
    "actor_id": "user-123",
    "actor_type": "USER",
    "actor_name": "John Doe",
    "resource_type": "product",
    "resource_id": "prod-456",
    "store_id": "store-789",
    "branch_ids": ["branch-1", "branch-2"],
    "action": "UPDATE",
    "old_values": {
      "price": 100,
      "stock": 50
    },
    "new_values": {
      "price": 120,
      "stock": 45
    },
    "metadata": {
      "ip_address": "192.168.1.1",
      "user_agent": "Mozilla/5.0"
    },
    "screen": "Product Management",
    "screen_ar": "إدارة المنتجات",
    "section": "Inventory",
    "section_ar": "المخزون"
  }'
echo -e "\n\n"

# Query Audit Logs (GET with query params)
echo "3. Query Audit Logs - Basic"
curl -X GET "$BASE_URL/audit/logs?store_id=store-789&start_date=2024-01-01T00:00:00Z&end_date=2024-12-31T23:59:59Z&page=1&limit=10" \
  -H "Content-Type: application/json"
echo -e "\n\n"

# Query Audit Logs with filters
echo "4. Query Audit Logs - With Actor Filter"
curl -X GET "$BASE_URL/audit/logs?store_id=store-789&actor_id=user-123&start_date=2024-01-01T00:00:00Z&end_date=2024-12-31T23:59:59Z&page=1&limit=10" \
  -H "Content-Type: application/json"
echo -e "\n\n"

# Query Audit Logs with action filter
echo "5. Query Audit Logs - With Action Filter"
curl -X GET "$BASE_URL/audit/logs?store_id=store-789&action=UPDATE&start_date=2024-01-01T00:00:00Z&end_date=2024-12-31T23:59:59Z&page=1&limit=10" \
  -H "Content-Type: application/json"
echo -e "\n\n"

# Query Audit Logs with resource filter
echo "6. Query Audit Logs - With Resource Filter"
curl -X GET "$BASE_URL/audit/logs?store_id=store-789&resource_type=product&resource_id=prod-456&start_date=2024-01-01T00:00:00Z&end_date=2024-12-31T23:59:59Z" \
  -H "Content-Type: application/json"
echo -e "\n\n"

# Query Audit Logs with search
echo "7. Query Audit Logs - With Search"
curl -X GET "$BASE_URL/audit/logs?store_id=store-789&search=product&start_date=2024-01-01T00:00:00Z&end_date=2024-12-31T23:59:59Z&page=1&limit=10" \
  -H "Content-Type: application/json"
echo -e "\n\n"

echo "✅ Examples completed!"
