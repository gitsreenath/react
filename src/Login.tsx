import { Box, Button, TextField } from "@mui/material"
import { useForm } from "react-hook-form"

interface FormData {
    UserName: string;
    password: string;
}
const Login = () => {
    const { handleSubmit, register,reset } = useForm<FormData>()

    const onSubmit = (data: FormData) => {
        console.log(data);
        reset()
    }

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '300px', margin: '0 auto', marginTop: '100px' }}>
                
                    <TextField label='User Name' required {...register("UserName")} />
                    <TextField label='Password' required {...register("password")} />
                    <Button type='submit' variant='contained'>Submit</Button>
                </Box>

            </form>
        </>
    )
}

export default Login