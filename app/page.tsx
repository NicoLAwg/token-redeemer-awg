"use client"
 
import { checkAccountAction } from "@/serverActions/checkAccountAction";
import { Button, Text } from "@chakra-ui/react";

interface Props {
  values: {}
}


export default function HomePage({values}: Props) {


  //Cuando hagas el submit del formulario llamas al serverActions
  // Y te puse values como valos a pasar pero podes mandar un objeto con todo, es decir values es un objeto
  // en la interface se define el valor de values, podrias poner lo que quieras
  const submitForm = async () => {
    const resp = await checkAccountAction(values);
  }

  return (
    <>
    <Text>HOME PAGE</Text>
    <Button onClick={submitForm}> PROBAR </Button>
    </>
  )

}
