import { FontAwesome } from '@react-native-vector-icons/fontawesome';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen(){



  return (

     
    <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
     <Text  style={estilos.titulo} >Bem-vindo !</Text>
      <Text  style={estilos.descricao} >Por favor, faça login para continuar</Text>
    <View style={estilos.fomulario}>
        <TextInput  placeholder="Nome Completo" style={estilos.input} />
        <TextInput placeholder="Telefone / E-mail" style={estilos.input} />
        <TextInput secureTextEntry placeholder="Senha" style={estilos.input} />
        <Text style={estilos.esqueceuSenha}>Esqueceu sua senha?</Text>
        <TouchableOpacity style={[estilos.input, { marginTop: 16, backgroundColor: '#000000', justifyContent:'center', alignItems:'center'}]}>
            <Text style={[estilos.descricao, {color: '#ffffff', fontWeight: 'bold', paddingTop:0,}]}>Entrar</Text>
        </TouchableOpacity>
    </View>
    <Text> ou </Text>

    <View style={estilos.estiloFlex}>
        <TouchableOpacity style={[estilos.estiloFlex, estilos.botaoSocial]}>
             <FontAwesome name="google" color="#01579b" size={24} />
            <Text>Google</Text>
        </TouchableOpacity>

         <TouchableOpacity style={[estilos.estiloFlex, estilos.botaoSocial]}>
             <FontAwesome name="facebook" color="#01579b" size={24} />
             <Text>Facebook</Text>
         </TouchableOpacity>
    </View>
    <View style={[estilos.estiloFlex, {paddingTop: 16}]}>
        <Text>Não tem uma conta? </Text> 
        <Text style={estilos.textSublinhado}>Criar Conta</Text>
    </View>
    </View>

  );


}


const estilos = StyleSheet.create({
    titulo : {
        fontSize: 24,
        fontWeight: 'bold'
    },
    descricao : {
        fontSize: 16,
        color: '#78909c',
        paddingTop: 10
    },
    fomulario:{
        width: '100%',
        paddingVertical: 8,
        paddingHorizontal: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 8
    },
    input: {
        width: '100%',
        borderRadius: 20,
        backgroundColor: '#eceff1',
        height: 40,
        paddingLeft: 16,
        marginTop: 8
    },
    esqueceuSenha: {
        textAlign: 'right',
        fontWeight: 'bold',
        fontSize: 14,
    },
    estiloFlex: {
        display: 'flex',
        flexDirection: 'row',
        gap: 8,
        marginTop: 14,
    },
    botaoSocial :{
        height: 40,
        width: 150,
        borderRadius: 20,
        backgroundColor: '#eceff1',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    textSublinhado: {
        textDecorationLine: 'underline'
    }
})