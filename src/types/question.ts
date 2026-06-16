export type Question = {
  id: string;
  content: string;
  reply: string | null;
  is_public: boolean;
  created_at: string;
};
