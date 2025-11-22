from typing import Dict, Any
from services.laravel_client import LaravelClient


WALLET_FUNCTIONS = [
    {
        "name": "get_wallet_balance",
        "description": "Get the current USD wallet balance for the user. Note: TransferHub only supports USD wallets.",
        "parameters": {
            "type": "object",
            "properties": {},
            "required": []
        }
    },
    {
        "name": "initiate_wallet_topup",
        "description": "Initiate a wallet top-up/deposit via Stripe payment. Only USD currency is supported. Returns payment details for the user to complete the transaction via Stripe.",
        "parameters": {
            "type": "object",
            "properties": {
                "amount": {
                    "type": "number",
                    "description": "The amount to top up in USD (e.g., 100.00)"
                },
                "currency": {
                    "type": "string",
                    "description": "Currency code - must be USD (only USD is supported)",
                    "default": "USD"
                }
            },
            "required": ["amount"]
        }
    }
]

async def execute_wallet_function(
    function_name: str,
    arguments: Dict[str, Any],
    laravel_client: LaravelClient
) -> Dict[str, Any]:
    """Execute wallet-related functions"""

    if function_name == "get_wallet_balance":
        return await laravel_client.get_wallet_balance()

    elif function_name == "initiate_wallet_topup":
        amount = arguments.get("amount")
        currency = arguments.get("currency", "USD")
        return await laravel_client.initiate_topup(amount, currency)

    else:
        return {"error": f"Unknown wallet function: {function_name}"}
