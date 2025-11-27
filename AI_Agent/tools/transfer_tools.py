from typing import Dict, Any, Optional
from services.laravel_client import LaravelClient

# Function definitions for OpenAI
TRANSFER_FUNCTIONS = [
    {
        "name": "search_users",
        "description": "Search for TransferHub users by email, phone number, or name to find their user ID for adding as beneficiary",
        "parameters": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "Search query (email, phone number, or name)"
                }
            },
            "required": ["query"]
        }
    },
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
    },
    {
        "name": "get_beneficiaries",
        "description": "Get list of user's saved beneficiaries/recipients for transfers",
        "parameters": {
            "type": "object",
            "properties": {},
            "required": []
        }
    },
    {
        "name": "add_beneficiary",
        "description": "Add an existing TransferHub user as a beneficiary/recipient. The user must already be registered in the system.",
        "parameters": {
            "type": "object",
            "properties": {
                "beneficiary_user_id": {
                    "type": "string",
                    "description": "User ID of the existing TransferHub user to add as beneficiary"
                },
                "payment_method": {
                    "type": "string",
                    "description": "Payment method: 'bank', 'wallet', or 'cash'",
                    "enum": ["bank", "wallet", "cash"]
                },
                "account_details": {
                    "type": "string",
                    "description": "Account details for the payment method (e.g., bank account number, wallet ID, or cash pickup location)"
                }
            },
            "required": ["beneficiary_user_id", "payment_method", "account_details"]
        }
    },
    {
        "name": "create_transfer",
        "description": "Create a money transfer to a beneficiary. IMPORTANT: Always get beneficiaries list first and ask user to select one before creating transfer.",
        "parameters": {
            "type": "object",
            "properties": {
                "beneficiary_id": {
                    "type": "string",
                    "description": "ID of the beneficiary to send money to"
                },
                "amount": {
                    "type": "number",
                    "description": "Amount to transfer"
                },
                "currency_sent": {
                    "type": "string",
                    "description": "Currency to send (default: USD)",
                    "default": "USD"
                },
                "currency_received": {
                    "type": "string",
                    "description": "Currency recipient will receive (default: USD)",
                    "default": "USD"
                }
            },
            "required": ["beneficiary_id", "amount"]
        }
    }
]

async def execute_transfer_function(
    function_name: str,
    arguments: Dict[str, Any],
    laravel_client: LaravelClient
) -> Dict[str, Any]:
    """Execute transfer-related functions"""

    if function_name == "search_users":
        query = arguments.get("query")
        return await laravel_client.search_users(query)

    elif function_name == "get_transfer_history":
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

    elif function_name == "get_beneficiaries":
        return await laravel_client.get_beneficiaries()

    elif function_name == "add_beneficiary":
        beneficiary_user_id = arguments.get("beneficiary_user_id")
        payment_method = arguments.get("payment_method")
        account_details = arguments.get("account_details")
        return await laravel_client.add_beneficiary(beneficiary_user_id, payment_method, account_details)

    elif function_name == "create_transfer":
        beneficiary_id = arguments.get("beneficiary_id")
        amount = arguments.get("amount")
        currency_sent = arguments.get("currency_sent", "USD")
        currency_received = arguments.get("currency_received", "USD")
        return await laravel_client.create_transfer(beneficiary_id, amount, currency_sent, currency_received)

    else:
        return {"error": f"Unknown transfer function: {function_name}"}
