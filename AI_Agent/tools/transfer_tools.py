from typing import Dict, Any, Optional
from services.laravel_client import LaravelClient

# Function definitions for OpenAI
TRANSFER_FUNCTIONS = [
    {
        "name": "get_transfer_history",
        "description": "Get the user's recent transfer history and transactions",
        "parameters": {
            "type": "object",
            "properties": {
                "limit": {
                    "type": "integer",
                    "description": "Number of recent transfers to retrieve (default: 5, max: 20)",
                    "default": 5
                }
            },
            "required": []
        }
    },
    {
        "name": "calculate_transfer_fee",
        "description": "Calculate the fee and exchange rate for a money transfer between currencies",
        "parameters": {
            "type": "object",
            "properties": {
                "from_currency": {
                    "type": "string",
                    "description": "Source currency code (e.g., USD, EUR)"
                },
                "to_currency": {
                    "type": "string",
                    "description": "Destination currency code (e.g., EUR, GBP)"
                },
                "amount": {
                    "type": "number",
                    "description": "Amount to transfer"
                }
            },
            "required": ["from_currency", "to_currency", "amount"]
        }
    },
    {
        "name": "get_exchange_rates",
        "description": "Get current exchange rates for different currencies",
        "parameters": {
            "type": "object",
            "properties": {
                "base_currency": {
                    "type": "string",
                    "description": "Base currency code (default: USD)",
                    "default": "USD"
                }
            },
            "required": []
        }
    }
]

async def execute_transfer_function(
    function_name: str,
    arguments: Dict[str, Any],
    laravel_client: LaravelClient
) -> Dict[str, Any]:
    """Execute transfer-related functions"""

    if function_name == "get_transfer_history":
        limit = arguments.get("limit", 5)
        return await laravel_client.get_transfer_history(limit)

    elif function_name == "calculate_transfer_fee":
        from_currency = arguments.get("from_currency")
        to_currency = arguments.get("to_currency")
        amount = arguments.get("amount")
        return await laravel_client.calculate_transfer_fee(from_currency, to_currency, amount)

    elif function_name == "get_exchange_rates":
        base_currency = arguments.get("base_currency", "USD")
        return await laravel_client.get_exchange_rates(base_currency)

    else:
        return {"error": f"Unknown transfer function: {function_name}"}
