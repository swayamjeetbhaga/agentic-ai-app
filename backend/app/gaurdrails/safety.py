def medical_guardrails(response):

    if "diagnosis" in response.lower():

        response += "\n\n⚠️ This is not a medical diagnosis."

    return response