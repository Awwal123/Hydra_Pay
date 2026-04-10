export interface OnboardingItem {
    id: string;
    title: string;
    description: string;
    image: any;
  }
  
  export interface OnboardingScreenProps {
    item: OnboardingItem;
    index: number;
  }
  
  export interface PaginationProps {
    data: OnboardingItem[];
    currentIndex: number;
  }