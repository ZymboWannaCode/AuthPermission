import supabase from "../config/supabase.js";
import { response } from "../utils/utils.js";

export const getUsers = async (req, res) => {
  const { data, error } = await supabase.from("user_role").select("*");

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(response(data));
};
