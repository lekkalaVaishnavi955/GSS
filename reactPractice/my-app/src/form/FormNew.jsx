import { ErrorMessage, Field, Form, Formik } from 'formik'
import React from 'react'

const FromNew = () => {

    
  return (
    <Formik>
        <Form>
           <Field type="text" name="name" placeholder="Enter your name" />
           <Field type="email" name ="email" placeholder="Enter the email"/>
           <Field type="password" name="password" placeholder="Enter your password"/>
        </Form>
    </Formik>
  )
}

export default FromNew