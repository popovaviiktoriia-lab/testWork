import { Button } from "@mui/material"
import styles from './Header.module.css'

const Header = () => {

    return (
        <header className={styles.Header}>
        
            <Button variant="outlined" color="error">Log Out</Button>
        </header>
    )
}
export default Header