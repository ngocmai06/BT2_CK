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

//Lấy tất cả liên hệ của user A. 
export const getContactsByUser = async (req, res) => {
  const data = await Contact.find({ userId: req.params.userId });
  res.json(data);
};

//Lấy các liên hệ thuộc nhóm “Bạn bè”. 
export const getContactsByGroupName = async (req, res) => {
  const { name } = req.query;
  const group = await Group.findOne({ name });
  const data = await Contact.find({ groupId: group?._id });
  res.json(data);
};

//Tìm liên hệ theo tên “Nguyễn Văn A”. 
export const searchContactByName = async (req, res) => {
  const { name } = req.query;
  const data = await Contact.find({
    fullName: { $regex: name, $options: "i" }
  });
  res.json(data);
};

//Lấy các liên hệ yêu thích. 
export const getFavoriteContacts = async (req, res) => {
  const data = await Favorite.find({ userId: req.params.userId })
    .populate("contactId");
  res.json(data);
};

//Sắp xếp danh bạ theo tên tăng dần.
export const sortContacts = async (req, res) => {
  const data = await Contact.find().sort({ fullName: 1 });
  res.json(data);
};

//Lấy các liên hệ thuộc công ty “FPT”. 
export const getContactsByCompany = async (req, res) => {
  const { company } = req.query;
  const data = await Contact.find({ company });
  res.json(data);
};

//Lọc các liên hệ ở Hà Nội và thuộc nhóm “Công việc”.
 export const filterContacts = async (req, res) => {
  const { address, groupName } = req.query;
  const group = await Group.findOne({ name: groupName });

  const data = await Contact.find({
    address: new RegExp(address, "i"),
    groupId: group?._id
  });

  res.json(data);
};

//Hiển thị liên hệ kèm tên group.  
export const getContactsWithGroup = async (req, res) => {
  const data = await Contact.find().populate("groupId", "name");
  res.json(data);
};

//Thống kê số liên hệ theo thành phố.
export const countByCity = async (req, res) => {
  const data = await Contact.aggregate([
    {
      $group: {
        _id: "$address",
        total: { $sum: 1 }
      }
    }
  ]);
  res.json(data);
};

//Tìm top 3 group có nhiều liên hệ nhất. 
export const topGroups = async (req, res) => {
  const data = await Contact.aggregate([
    {
      $group: {
        _id: "$groupId",
        total: { $sum: 1 }
      }
    },
    { $sort: { total: -1 } },
    { $limit: 3 },
    {
      $lookup: {
        from: "groups",
        localField: "_id",
        foreignField: "_id",
        as: "group"
      }
    }
  ]);
  res.json(data);
};

//Tìm các liên hệ có số điện thoại bị trùng. 
export const duplicatePhones = async (req, res) => {
  const data = await Contact.aggregate([
    {
      $group: {
        _id: "$phone",
        count: { $sum: 1 },
        contacts: { $push: "$$ROOT" }
      }
    },
    {
      $match: { count: { $gt: 1 } }
    }
  ]);
  res.json(data);
};

//Tìm các liên hệ chưa từng có tương tác. 
export const noInteraction = async (req, res) => {
  const data = await Contact.find({
    $or: [
      { interactions: { $exists: false } },
      { interactions: { $size: 0 } }
    ]
  });
  res.json(data);
};

//Tính số lần tương tác trung bình của mỗi liên hệ. 
export const avgInteraction = async (req, res) => {
  const data = await Contact.aggregate([
    {
      $project: {
        interactionCount: { $size: "$interactions" }
      }
    },
    {
      $group: {
        _id: null,
        avg: { $avg: "$interactionCount" }
      }
    }
  ]);
  res.json(data);
};

//Thống kê số liên hệ được tạo theo từng tháng.
export const contactsByMonth = async (req, res) => {
  const data = await Contact.aggregate([
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" }
        },
        total: { $sum: 1 }
      }
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } }
  ]);
  res.json(data);
};