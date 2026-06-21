
import { Button, TextField } from '@mui/material'

import { useForm } from 'react-hook-form'

const SignUp = () => {

  const { handleSubmit, register } = useForm()

  const onSubmit = (data: any) => {
    console.log(data);

  }
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>

        <TextField label='First Name' required {...register("firstName")} />
        <TextField label='Second Name' required {...register("secondName")} />
        <Button type='submit' variant='contained'>Submit</Button>

      </form>
    </>
  )
}

export default SignUp