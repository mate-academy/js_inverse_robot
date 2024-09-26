'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const values = Object.values(robot);
  const keys = Object.keys(robot);
  const newObj = {};

  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      if (values[i] === values[j]) {
        return null;
      }
    }

    newObj[values[i]] = keys[i];
  }

  return newObj;
}

module.exports = inverseRobot;
