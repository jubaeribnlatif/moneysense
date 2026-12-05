export type IconName = "search" | "arrow-right" | "arrow-up-right" | "chevron-down" | "chevron-right" | "plus" | "close" | "check" | "plane" | "dining" | "bag" | "globe" | "moon" | "sprout" | "card" | "percent" | "shield-check" | "clock" | "pin" | "compare" | "bell" | "book" | "calendar" | "sliders" | "calc" | "lounge";
export type CardTone = "graphite" | "silver" | "mist";
export type CardStatus = "bank-confirmed" | "bank-supplied" | "editor-checked";

export interface IconProps { name: IconName; size?: number; strokeWidth?: number; title?: string; className?: string }
export interface ButtonProps { variant?: "primary" | "secondary" | "outline" | "selected" | "ghost"; size?: "sm" | "md" | "lg"; icon?: IconName | null; iconPosition?: "left" | "right"; href?: string; disabled?: boolean; pressed?: boolean; onClick?: () => void; children?: any }
export interface ChipProps { selected?: boolean; icon?: IconName; onClick?: () => void; children?: any }
export interface BadgeProps { kind?: "verified" | "live" | "expiring" | "sponsored"; children?: any }
export interface NavProps { links?: { label: string; href: string; current?: boolean }[]; cta?: string; ctaHref?: string; homeHref?: string; onSearch?: () => void }
export interface SearchBarProps { placeholder?: string; suggestions?: { icon?: IconName; text: string; meta?: string }[]; hints?: string[]; defaultValue?: string; cta?: string; hideButton?: boolean; onSearch?: (text: string) => void }
export interface OfferCardProps { merchant: string; category?: IconName; value: string; unit?: string; title: string; valid: string; verified?: string; expiring?: boolean; sponsored?: boolean; href?: string }
export interface StatProps { figure: string; label: string; source?: string; size?: "lg" | "md" }
export interface PaymentCardProps { bank: string; product: string; network?: string; tier?: string; tone?: CardTone; orientation?: "horizontal" | "vertical"; size?: "lg" | "md" | "sm"; back?: { fee?: string; renewal?: string; income?: string }; flippable?: boolean; flipped?: boolean; onFlip?: (flipped: boolean) => void; float?: boolean }
export interface TagListProps { items: string[]; max?: number }
export interface SourceNoteProps { status?: CardStatus; date?: string; href?: string }
export interface CardData { bank: string; product: string; network?: string; tier?: string; tone?: CardTone; orientation?: "horizontal" | "vertical"; suits?: string; tags?: string[]; fee?: string; renewal?: string; income?: string; offers?: number; applyHref?: string; offersHref?: string; href?: string; sponsored?: boolean; status?: CardStatus; verified?: string }
export interface CardFeatureProps { card: CardData; compared?: boolean; onCompare?: () => void }
export interface CardTileProps { card: CardData; selected?: boolean; onSelect?: () => void }
export interface HeroProps { lead?: string; phrases?: string[]; interval?: number; paused?: boolean; placeholder?: string; suggestions?: { icon?: IconName; text: string; meta?: string }[]; moments?: string[]; moment?: string | null; onMoment?: (moment: string | null) => void; stats?: string; onSearch?: (text: string) => void }
