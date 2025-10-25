import Property from "../models/Property.js";

// --- CREATE PROPERTY (Admin only) ---
export const addProperty = async (req, res) => {
  try {
    // Add 'featured'
    const { title, description, price, location, featured } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : "";

    if (!title || !description || !price || !location) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newProperty = {
      title,
      description,
      price,
      location,
      image,
      featured: featured || false, // Handle 'featured'
    };

    const property = await Property.create(newProperty);
    res.status(201).json(property);
  } catch (err) {
    console.error("Add property error:", err);
    res.status(500).json({ message: err.message });
  }
};

// --- UPDATE PROPERTY (Admin only) ---
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    // Assuming verifyAdmin middleware already checked this
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    const updatedData = { ...req.body };

    if (req.file) updatedData.image = `/uploads/${req.file.filename}`;

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      { $set: updatedData },
      { new: true }
    );

    res.json(updatedProperty);
  } catch (err) {
    console.error("Update property error:", err);
    res.status(500).json({ message: err.message });
  }
};

// --- GET ALL PROPERTIES (Public) ---
// THIS IS THE NEW, CORRECTED FUNCTION FOR FILTERS
export const getProperties = async (req, res) => {
  try {
    // 1. Get all the filter data from the request query
    const { search, location, minPrice, maxPrice, sort, featured } = req.query;

    // 2. Build the main filter object for MongoDB
    const filter = {};

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    
    // Handle price range
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }
      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    // Handle featured checkbox
    if (featured === 'true' || featured === true) {
      filter.featured = true;
    }

    // 3. Build the sort object
    const sortOptions = {};
    if (sort === 'asc') {
      sortOptions.price = 1; // 1 for ascending
    } else if (sort === 'desc') {
      sortOptions.price = -1; // -1 for descending
    } else {
      // Default sort by newest if no price sort is given
      sortOptions.createdAt = -1;
    }

    // 4. Find all properties using the 'filter' and 'sort' objects
    const properties = await Property.find(filter).sort(sortOptions);

    res.json(properties);
    
  } catch (err) {
    console.error("Get properties error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// --- GET SINGLE PROPERTY (Public) ---
export const getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });
    res.json(property);
  } catch (err) {
    console.error("Get property error:", err);
    res.status(500).json({ message: err.message });
  }
};

// --- DELETE PROPERTY (Admin only) ---
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    await property.deleteOne();
    res.json({ message: "Property deleted successfully" });
  } catch (err) {
    console.error("Delete property error:", err);
    res.status(500).json({ message: err.message });
  }
};