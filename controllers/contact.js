import Contact from "../models/contact.js";

export const createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.json(contact);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

export const getContacts = async (req, res) => {
  try {
    const { search, sort } = req.query;

    let query = {};

    if (search) {
      query.fullName = { $regex: search, $options: "i" };
    }

    let data = Contact.find(query).populate("groupId");

    if (sort === "asc") data = data.sort({ fullName: 1 });
    if (sort === "desc") data = data.sort({ fullName: -1 });

    const result = await data;
    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

export const updateContact = async (req, res) => {
  const data = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

export const deleteContact = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json("Deleted");
};