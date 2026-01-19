from app.ai.tools.extract_interaction import extract_interaction


if __name__ == "__main__":
    text = (
        "Met Dr Sharma, discussed Metformin for diabetes, "
        "doctor response was positive, asked for brochure, "
        "follow up next week"
    )

    result = extract_interaction(text)
    print(result)
