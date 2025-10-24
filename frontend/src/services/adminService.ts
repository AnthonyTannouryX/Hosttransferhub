import { apiClient } from './apiClient';

export interface AdminTransfer {
  id: string;
  transfer_reference: string;
  sender_name: string;
  sender_email: string;
  recipient_name: string;
  recipient_email: string;
  amount_sent: number | string;
  amount_received: number | string;
  currency_sent: string;
  currency_received: string;
  transfer_fee: number | string;
  status: string;
  speed_tier: string;
  created_at: string;
  completed_at?: string;
}

export interface AdminDashboard {
  admin: {
    id: string;
    name: string;
    email: string;
    user_type: string;
  };
  wallets: Array<{
    id: string;
    currency: string;
    balance: number;
    formatted_balance: string;
    is_active: boolean;
    currency_info: any;
  }>;
  statistics: {
    total_fees_collected: number;
    total_transfers: number;
    completed_transfers: number;
    pending_transfers: number;
    processing_transfers: number;
    total_volume: number;
    speed_tier_breakdown: Record<string, number>;
  };
  speed_tier_info: Record<string, {
    processing_time: number;
    description: string;
  }>;
  recent_fees: Array<{
    id: string;
    transaction_reference: string;
    amount: number;
    currency: string;
    description: string;
    created_at: string;
    metadata: any;
  }>;
}

export interface AdminWalletTransaction {
  id: string;
  transaction_reference: string;
  type: string;
  amount: number;
  formatted_amount: string;
  balance_before: number;
  balance_after: number;
  description: string;
  currency: string;
  status_color: string;
  created_at: string;
  metadata: any;
}

export interface UpdateTransferStatusRequest {
  status: 'pending' | 'processing' | 'completed' | 'failed';
  notes?: string;
}

export interface UpdateTransferStatusResponse {
  success: boolean;
  message: string;
  transfer: {
    id: string;
    transfer_reference: string;
    status: string;
    completed_at?: string;
  };
}

export class AdminService {
  /**
   * Get admin dashboard data
   */
  static async getDashboard(): Promise<AdminDashboard> {
    console.log('🔍 AdminService: Getting dashboard data...');
    try {
      const response = await apiClient.get('/admin/dashboard');
      console.log('✅ AdminService: Dashboard data received:', response);
      return response as any;
    } catch (error) {
      console.error('❌ AdminService: Failed to get dashboard data:', error);
      throw error;
    }
  }

  /**
   * Get all transfers for admin management
   */
  static async getTransfers(): Promise<{
    success: boolean;
    transfers: AdminTransfer[];
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    console.log('🔍 AdminService: Getting transfers...');
    try {
      const response = await apiClient.get('/admin/transfers');
      console.log('✅ AdminService: Transfers received:', response);
      return response as any;
    } catch (error) {
      console.error('❌ AdminService: Failed to get transfers:', error);
      throw error;
    }
  }

  /**
   * Update transfer status
   */
  static async updateTransferStatus(
    transferId: string, 
    data: UpdateTransferStatusRequest
  ): Promise<UpdateTransferStatusResponse> {
    console.log('🔍 AdminService: Updating transfer status:', { transferId, data });
    try {
      const response = await apiClient.put(`/admin/transfers/${transferId}/status`, data);
      console.log('✅ AdminService: Transfer status updated:', response);
      return response as any;
    } catch (error) {
      console.error('❌ AdminService: Failed to update transfer status:', error);
      throw error;
    }
  }

  /**
   * Get admin wallet transactions
   */
  static async getWalletTransactions(): Promise<{
    success: boolean;
    transactions: AdminWalletTransaction[];
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    console.log('🔍 AdminService: Getting wallet transactions...');
    try {
      const response = await apiClient.get('/admin/wallet-transactions');
      console.log('✅ AdminService: Wallet transactions received:', response);
      return response as any;
    } catch (error) {
      console.error('❌ AdminService: Failed to get wallet transactions:', error);
      throw error;
    }
  }

  /**
   * Get processing configuration
   */
  static async getConfig(): Promise<{
    success: boolean;
    config: {
      transfer_processing_mode: string;
      automated_processing: any;
      manual_processing: any;
      wallet_processing: any;
      status_transitions: any;
      admin_dashboard: any;
    };
  }> {
    const response = await apiClient.get('/admin/config');
    return response as any;
  }

  /**
   * Update processing configuration
   */
  static async updateConfig(config: any): Promise<{
    success: boolean;
    message: string;
    config: any;
  }> {
    const response = await apiClient.put('/admin/config', config);
    return response as any;
  }

  /**
   * Get processing mode options
   */
  static async getProcessingModes(): Promise<{
    success: boolean;
    modes: Array<{
      value: string;
      label: string;
      description: string;
      features: string[];
    }>;
  }> {
    const response = await apiClient.get('/admin/processing-modes');
    return response as any;
  }
}
