import Event from "../models/eventModel.js";

export const getSearchResult = async (req, res) => {
    try {
        let { searchEvent, searchLocation } = req.body;
        
        // Safely clean search terms
        searchEvent = typeof searchEvent === "string" ? searchEvent.trim().replace(/\./g, "\\.") : "";
        searchLocation = typeof searchLocation === "string" ? searchLocation.trim().replace(/\./g, "\\.") : "";

        if (searchEvent.length === 0 && searchLocation.length === 0) {
            return res.status(400).json({ message: "Please enter an event name, job title, or location to search." });
        }

        const query = {};

        if (searchEvent.length > 0) {
            query.$or = [
                { title: { $regex: searchEvent, $options: 'i' } },
                { "roles.role": { $regex: searchEvent, $options: 'i' } }
            ];
        }

        if (searchLocation.length > 0) {
            query.location = { $regex: searchLocation, $options: 'i' };
        }

        const searchQuery = await Event.find(query).populate('host', 'name email role isActive');

        if (searchQuery.length === 0) {
            return res.status(404).json({ message: "No Event Or Job Title Found matching your criteria" });
        }

        return res.status(200).json({ message: `Found ${searchQuery.length} result(s)`, data: searchQuery });

    } catch (error) {
        console.log("Error in getSearchResult Controller:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
