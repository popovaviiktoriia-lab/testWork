import { TextField } from "@mui/material";
import { useFetchAllCourses } from '../../api/courseApi.js'
import { useState, useEffect } from "react";

const SearchBar = ({ setFilteredCourses }) => {

    const [value, setValue] = useState("")
    const { data: courses } = useFetchAllCourses()

    const onChange = (e) => {
        setValue(e.target.value)
    }

    useEffect(() => {
        const filtered = courses.filter((c) =>
            c.title.toLowerCase() === (value.toLowerCase())
        );
        setFilteredCourses(filtered);
    }, [value, courses]);

    return (
        <TextField
            fullWidth
            variant="outlined"
            placeholder="Look up for new courses here..."
            value={value}
            onChange={onChange}
            sx={{ mt: 3 }}
            size="small"
        />
    );
};

export default SearchBar;
