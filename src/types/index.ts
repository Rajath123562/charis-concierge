/**
 * Centralized TypeScript types for the CHARIS application.
 *
 * All shared interfaces live here so components and server-side code
 * reference a single source of truth — avoiding drift between the
 * API route's expectations and the frontend's rendering logic.
 */

import type { ChangeEvent } from "react";

// --------------------------------------------------------------------------
// Gift / Product Types
// --------------------------------------------------------------------------

/**
 * Represents a luxury gift from the curated mock catalog.
 * Mirrors objects in `/lib/mock-data.json` and the extended catalog in `/data/gifts.json`.
 */
export interface MockGift {
  id: string;
  name: string;
  price: number;
  description: string;
  tags: string[];
}

/** Extended gift type from the legacy 25-item catalog (brand, emoji hero, etc.). */
export interface Gift {
  id: string;
  name: string;
  brand: string;
  category: string;
  priceUSD: number;
  description: string;
  occasion: string[];
  recipientType: string[];
  imageEmoji: string;
}

/** Budget tiers the AI uses when calling the gift search tool. */
export type BudgetTier = "low-budget" | "mid-budget" | "high-budget";

/** Parameters extracted from conversation to search the catalog. */
export interface GiftSearchParams {
  recipient: string;
  occasion: string;
  budget: BudgetTier;
}

/** Filter criteria for the legacy gift search utility in `/lib/gifts.ts`. */
export interface LegacyGiftSearchParams {
  occasion?: string;
  recipientType?: string;
  maxBudget?: number;
  minBudget?: number;
  category?: string;
}

// --------------------------------------------------------------------------
// Chat Types
// --------------------------------------------------------------------------

/** Roles allowed in the conversational UI and API validation layer. */
export type ChatRole = "user" | "assistant";

/** Props for a single rendered chat bubble. */
export interface ChatBubbleProps {
  role: ChatRole;
  content: string;
}

/** Props for the inline product recommendation card. */
export interface ProductCardProps {
  gift: MockGift;
  index: number;
}

/** Props for the horizontal gift carousel shown after a tool invocation. */
export interface ProductCarouselProps {
  gifts: MockGift[];
  messageId: string;
  partIndex: number;
}

/** Props for the chat page header bar. */
export interface ChatHeaderProps {
  backHref?: string;
  title?: string;
  subtitle?: string;
}

/** Props for the message input bar at the bottom of the chat screen. */
export interface ChatInputBarProps {
  input: string;
  isLoading: boolean;
  onInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

/** Props for the graceful error banner shown when the API is unreachable. */
export interface ChatErrorBannerProps {
  /** Optional override; defaults to a brand-appropriate apology. */
  message?: string;
}

/** Props for the "curating selection" indicator while a tool runs. */
export interface ToolSearchIndicatorProps {
  messageId: string;
  partIndex: number;
}

/** Props for the typing/thinking dots while the model generates a reply. */
export interface ThinkingIndicatorProps {
  label?: string;
}

// --------------------------------------------------------------------------
// Dashboard Types
// --------------------------------------------------------------------------

export type ConsultationStatus = "Delivered" | "In Transit";

export interface PastConsultation {
  id: string;
  recipient: string;
  occasion: string;
  date: string;
  giftChosen: string;
  budget: string;
  status: ConsultationStatus;
}

export interface PastGiftCardProps {
  recipient: string;
  occasion: string;
  date: string;
  giftChosen: string;
  budget: string;
  status: string;
  index: number;
}

// --------------------------------------------------------------------------
// UI Component Types
// --------------------------------------------------------------------------

export interface ButtonBaseProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
}

/** Configuration for a single floating particle in the landing hero. */
export interface HeroParticle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
}

// --------------------------------------------------------------------------
// AI SDK Message Types (client-side rendering)
// --------------------------------------------------------------------------

/** Props for rendering one part of an AI SDK message stream. */
export interface MessagePartRendererProps {
  message: import("@ai-sdk/react").Message;
  partIndex: number;
}

/** Props for the scrollable message list. */
export interface MessageFeedProps {
  messages: import("@ai-sdk/react").Message[];
  isLoading: boolean;
  hasError: boolean;
}
