// Згенеровано з Supabase. Не редагуйте вручну:
// після кожної міграції оновлюйте командою `pnpm db:types`.
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      corporate_requests: {
        Row: {
          budget: string | null
          company: string | null
          contact: string
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          quantity: number | null
        }
        Insert: {
          budget?: string | null
          company?: string | null
          contact: string
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          quantity?: number | null
        }
        Update: {
          budget?: string | null
          company?: string | null
          contact?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          quantity?: number | null
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: { created_at: string; email: string }
        Insert: { created_at?: string; email: string }
        Update: { created_at?: string; email?: string }
        Relationships: []
      }
      order_items: {
        Row: {
          id: number
          kind: string
          line_total: number
          name: string
          options: Json
          order_id: string
          product_id: string
          quantity: number
          unit_price: number
        }
        Insert: {
          id?: never
          kind: string
          line_total: number
          name: string
          options?: Json
          order_id: string
          product_id: string
          quantity: number
          unit_price: number
        }
        Update: {
          id?: never
          kind?: string
          line_total?: number
          name?: string
          options?: Json
          order_id?: string
          product_id?: string
          quantity?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string
          city: string
          client_token: string
          comment: string | null
          created_at: string
          delivery_method: string
          email: string | null
          first_name: string
          gift_note: string | null
          id: string
          last_name: string
          number: number
          payment_method: string
          phone: string
          recipient_name: string | null
          recipient_phone: string | null
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          updated_at: string
        }
        Insert: {
          address: string
          city: string
          client_token: string
          comment?: string | null
          created_at?: string
          delivery_method: string
          email?: string | null
          first_name: string
          gift_note?: string | null
          id?: string
          last_name: string
          number?: never
          payment_method: string
          phone: string
          recipient_name?: string | null
          recipient_phone?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          updated_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["orders"]["Insert"]>
        Relationships: []
      }
      products: {
        Row: {
          active: boolean
          badge: string | null
          badge_tone: string
          box_group: string | null
          category_label: string | null
          contents: string[]
          created_at: string
          description: string | null
          id: string
          images: string[]
          kind: string
          labels: string[]
          name: string
          price: number
          price_from: boolean
          short: string
          sort: number
          tags: string[]
          updated_at: string
        }
        Insert: {
          active?: boolean
          badge?: string | null
          badge_tone?: string
          box_group?: string | null
          category_label?: string | null
          contents?: string[]
          created_at?: string
          description?: string | null
          id: string
          images?: string[]
          kind: string
          labels?: string[]
          name: string
          price: number
          price_from?: boolean
          short?: string
          sort?: number
          tags?: string[]
          updated_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_order: { Args: { payload: Json }; Returns: Json }
      submit_corporate_request: { Args: { payload: Json }; Returns: undefined }
      subscribe_newsletter: { Args: { p_email: string }; Returns: undefined }
    }
    Enums: {
      order_status: "new" | "confirmed" | "shipped" | "done" | "cancelled"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export const Constants = {
  public: {
    Enums: {
      order_status: ["new", "confirmed", "shipped", "done", "cancelled"],
    },
  },
} as const
