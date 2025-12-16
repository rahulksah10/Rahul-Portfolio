import * as yup from 'yup'

export const formSchema =  yup.object(
    {
        name:yup.string().required("required field").min(3).max(20),
        email:yup.string().required("required field").email(),
        message:yup.string().required("required field")
    }
)
