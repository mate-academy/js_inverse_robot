'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const res = {};

  for (const key in robot) {
    if (res[robot[key]]) {
      return null;
    };
    res[robot[key]] = key;
  };
  
  console.log(res);
  console.log(res);
  console.log(res);
  

  return res;
}

module.exports = inverseRobot;
