'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  /*  const values = Object.values(robot);
  let inversBot = {};

  for (const key in robot) {
    inversBot[robot[key]] = key;
  }

  for (let i = 0; i < values.length; i++) {
    if (values[i] === values[i + 1]) {
      inversBot = null;
    }
  }

  return inversBot; */

  const inverse = {};

  for (const key in robot) {
    const value = robot[key];

    if (inverse.hasOwnProperty(value)) {
      return null;
    } else {
      inverse[value] = key;
    }
  }

  return inverse;
}

module.exports = inverseRobot;
