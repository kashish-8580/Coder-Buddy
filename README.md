# CoderBuddy

CoderBuddy is an AI-powered agent designed to assist developers in creating and managing projects. It uses advanced language models to generate structured plans, implement tasks, and manage files within a project. The agent is built using the LangChain framework and integrates tools for file manipulation, task planning, and execution.

## Features

- **Planner Agent**: Converts user prompts into structured project plans.
- **Architect Agent**: Breaks down plans into detailed task steps.
- **Coder Agent**: Implements tasks by interacting with project files using tools.
- **Tool Integration**: Includes tools for reading, writing, and listing files, as well as executing commands.
- **Customizable Prompts**: Easily modify prompts to adapt to different project requirements.

## Project Structure

```
agentic ai/
├── agent/
│   ├── graph.py          # Main logic for the agent's state graph
│   ├── prompts.py        # Prompt templates for the agents
│   ├── states.py         # Data models for agent states
│   ├── tools.py          # Tools for file manipulation and command execution
├── main.py               # Entry point for running the agent
└── README.md             # Project documentation
```

## Prerequisites

- Python 3.11 or higher
- Virtual environment (recommended)
- Required Python packages (see `requirements.txt`)

## Setup Instructions

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd agentic ai
   ```

2. **Set Up a Virtual Environment**:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set Up Environment Variables**:
   Create a `.env` file in the project root and define the necessary environment variables:
   ```
   # Example .env file
   OPENAI_API_KEY=<your-api-key>
   ```

5. **Run the Agent**:
   ```bash
   python main.py
   ```

## Usage

1. **Provide a User Prompt**:
   When running the agent, provide a prompt describing the project you want to create. For example:
   ```
   Build a colourful modern todo app in HTML, CSS, and JavaScript.
   ```

2. **Agent Workflow**:
   - **Planner**: Converts the prompt into a structured plan.
   - **Architect**: Breaks the plan into detailed tasks.
   - **Coder**: Implements the tasks step-by-step, modifying project files as needed.

3. **Output**:
   The final state of the project will be printed to the console, and all generated files will be saved in the `generated_project` directory.

## Tools

The following tools are integrated into the agent:

- **write_file(path, content)**: Writes content to a specified file.
- **read_file(path)**: Reads content from a specified file.
- **list_files(directory)**: Lists all files in a specified directory.
- **get_current_directory()**: Returns the current working directory.

## Debugging

- Enable verbose and debug mode by setting the following in `graph.py`:
  ```python
  set_debug(True)
  set_verbose(True)
  ```

- Check logs for detailed error messages.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests to improve the project.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## Acknowledgments

- Built with [LangChain](https://github.com/hwchase17/langchain) and [ChatGroq](https://groq.com/).
- Inspired by modern AI-driven development workflows.
