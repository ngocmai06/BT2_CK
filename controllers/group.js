import Group from "../models/group.js";

export const createGroup = async (req, res) => {
  try {
    const data = await Group.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

export const getGroups = async (req, res) => {
  try {
    const data = await Group.find().populate("userId");
    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

export const updateGroup = async (req, res) => {
  const data = await Group.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

export const deleteGroup = async (req, res) => {
  await Group.findByIdAndDelete(req.params.id);
  res.json("Deleted");
};