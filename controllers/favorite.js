import Favorite from "../models/favorite.js";

export const createFavorite = async (req, res) => {
  try {
    const { userId, contactId } = req.body;

    const exist = await Favorite.findOne({ userId, contactId });
    if (exist) {
      return res.status(400).json("Already favorite");
    }

    const data = await Favorite.create({ userId, contactId });
    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

export const getFavorites = async (req, res) => {
  try {
    const data = await Favorite.find()
      .populate("userId")
      .populate("contactId");

    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

export const updateFavorite = async (req, res) => {
  try {
    const data = await Favorite.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

export const deleteFavorite = async (req, res) => {
  await Favorite.findByIdAndDelete(req.params.id);
  res.json("Deleted");
};