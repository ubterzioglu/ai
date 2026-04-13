export interface Database {
  public: {
    Tables: {
      providers: {
        Row: {
          id: string;
          name: string;
          slug: string;
          category: string;
          website_url: string | null;
          pricing_url: string | null;
          docs_url: string | null;
          help_url: string | null;
          logo_url: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          category: string;
          website_url?: string | null;
          pricing_url?: string | null;
          docs_url?: string | null;
          help_url?: string | null;
          logo_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          category?: string;
          website_url?: string | null;
          pricing_url?: string | null;
          docs_url?: string | null;
          help_url?: string | null;
          logo_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      plans: {
        Row: {
          id: string;
          provider_id: string;
          plan_name: string;
          billing_type: string;
          currency: string;
          monthly_price: number | null;
          yearly_price: number | null;
          seat_price_monthly: number | null;
          input_price_per_1m_tokens: number | null;
          output_price_per_1m_tokens: number | null;
          cached_input_price_per_1m_tokens: number | null;
          batch_input_price_per_1m_tokens: number | null;
          batch_output_price_per_1m_tokens: number | null;
          included_credits: number | null;
          overage_price: number | null;
          overage_unit: string | null;
          official_source_url: string | null;
          source_kind: string | null;
          last_verified_at: string | null;
          confidence_score: number | null;
          needs_review: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          provider_id: string;
          plan_name: string;
          billing_type: string;
          currency?: string;
          monthly_price?: number | null;
          yearly_price?: number | null;
          seat_price_monthly?: number | null;
          input_price_per_1m_tokens?: number | null;
          output_price_per_1m_tokens?: number | null;
          cached_input_price_per_1m_tokens?: number | null;
          batch_input_price_per_1m_tokens?: number | null;
          batch_output_price_per_1m_tokens?: number | null;
          included_credits?: number | null;
          overage_price?: number | null;
          overage_unit?: string | null;
          official_source_url?: string | null;
          source_kind?: string | null;
          last_verified_at?: string | null;
          confidence_score?: number | null;
          needs_review?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          provider_id?: string;
          plan_name?: string;
          billing_type?: string;
          currency?: string;
          monthly_price?: number | null;
          yearly_price?: number | null;
          seat_price_monthly?: number | null;
          input_price_per_1m_tokens?: number | null;
          output_price_per_1m_tokens?: number | null;
          cached_input_price_per_1m_tokens?: number | null;
          batch_input_price_per_1m_tokens?: number | null;
          batch_output_price_per_1m_tokens?: number | null;
          included_credits?: number | null;
          overage_price?: number | null;
          overage_unit?: string | null;
          official_source_url?: string | null;
          source_kind?: string | null;
          last_verified_at?: string | null;
          confidence_score?: number | null;
          needs_review?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      price_snapshots: {
        Row: {
          id: string;
          provider_id: string | null;
          plan_id: string | null;
          fetched_at: string;
          source_url: string | null;
          raw_text: string | null;
          raw_json: Record<string, unknown> | null;
          parsed_json: Record<string, unknown> | null;
          parser_version: string | null;
          fetch_method: string | null;
          hash: string | null;
          status: string | null;
        };
        Insert: {
          id?: string;
          provider_id?: string | null;
          plan_id?: string | null;
          fetched_at?: string;
          source_url?: string | null;
          raw_text?: string | null;
          raw_json?: Record<string, unknown> | null;
          parsed_json?: Record<string, unknown> | null;
          parser_version?: string | null;
          fetch_method?: string | null;
          hash?: string | null;
          status?: string | null;
        };
        Update: {
          id?: string;
          provider_id?: string | null;
          plan_id?: string | null;
          fetched_at?: string;
          source_url?: string | null;
          raw_text?: string | null;
          raw_json?: Record<string, unknown> | null;
          parsed_json?: Record<string, unknown> | null;
          parser_version?: string | null;
          fetch_method?: string | null;
          hash?: string | null;
          status?: string | null;
        };
      };
      price_changes: {
        Row: {
          id: string;
          provider_id: string | null;
          plan_id: string | null;
          changed_at: string;
          field_name: string | null;
          old_value: string | null;
          new_value: string | null;
          change_type: string | null;
        };
        Insert: {
          id?: string;
          provider_id?: string | null;
          plan_id?: string | null;
          changed_at?: string;
          field_name?: string | null;
          old_value?: string | null;
          new_value?: string | null;
          change_type?: string | null;
        };
        Update: {
          id?: string;
          provider_id?: string | null;
          plan_id?: string | null;
          changed_at?: string;
          field_name?: string | null;
          old_value?: string | null;
          new_value?: string | null;
          change_type?: string | null;
        };
      };
    };
  };
}
