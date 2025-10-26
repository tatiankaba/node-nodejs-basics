const parseArgs = () => {
  const args = process.argv.slice(2);
  const result = [];
  for( let i = 0; i < args.length; i += 2 ) {
      const key = args[i].replace('--', '');
      result.push(`${key} is ${args[i+1]}`);
  }
  console.log(result);

};

parseArgs();
