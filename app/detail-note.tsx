import Ionicons from "@expo/vector-icons/Ionicons"
import { View, Text, TouchableOpacity, TextInput, Button } from 'react-native'
import React, { useState } from 'react'
import { router, useLocalSearchParams } from 'expo-router'

import { useEditNote } from "@/hooks/useNote"

const DetailNote = () => {
  const params = useLocalSearchParams()
  const [content, setContent] = useState(params.content)
  const {error, mutate: editNote } = useEditNote()
  return (
    <View style={{marginLeft:10}}>
      <View style={{flexDirection: "row", padding: 10, justifyContent:"space-between", width:"100%", marginTop: 30}}>
      <TouchableOpacity onPress={()=> router.replace("/")}>
        <Ionicons name="arrow-back" size={20}/>
      </TouchableOpacity>
      <Text>DetailNote</Text>
      </View>
      <TextInput
      style={{
        borderColor: 'black',
        borderWidth: 1,
        width:"100%"
      }}
      onChangeText={(text)=> setContent(text)}
      value={content as string}
      />
      <Button title="update" onPress={()=> editNote({
        content:content as string,
        id:parseInt(params.id as string)

      })}/>

    </View >
  )
}

export default DetailNote