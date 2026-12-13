const componentFactories = new Set(["forwardRef", "memo"]);

const isComponentName = (node) => node?.type === "Identifier" && /^[A-Z]/.test(node.name);

const isComponentInitializer = (node) => {
  if (node?.type === "ArrowFunctionExpression" || node?.type === "FunctionExpression") {
    return true;
  }

  if (node?.type !== "CallExpression") return false;

  const factory = node.callee.type === "MemberExpression" ? node.callee.property : node.callee;
  return factory.type === "Identifier" && componentFactories.has(factory.name);
};

export const oneComponentPerFile = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      multiple: "Move {{name}} to its own file. Each file should declare one React component.",
    },
  },
  create: (context) => {
    let componentCount = 0;

    const check = (name) => {
      if (!isComponentName(name)) return;
      componentCount += 1;
      if (componentCount > 1)
        context.report({ node: name, messageId: "multiple", data: { name: name.name } });
    };

    return {
      FunctionDeclaration: (node) => {
        check(node.id);
      },
      VariableDeclarator: (node) => {
        if (isComponentInitializer(node.init)) check(node.id);
      },
    };
  },
};
