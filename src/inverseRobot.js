'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  // const valueArray = (Object.values(robot));

  // for (let i = 0; i < valueArray.length; i++) {
  //   for (let j = i + 1; j < valueArray.length; j++) {
  //     if (valueArray[i] === valueArray[j]) {
  //       return null;
  //     }
  //   }
  // }

  // const swap = Object.entries(robot).map(
  //   ([key, value]) => ({ [value]: key })
  // );

  // const newObject = Object.assign({}, ...swap);

  // return newObject;
  const inversed = {};
  const values = Object.values(robot);

  const newValues = new Set(values).size;

  if (newValues !== values.length) {
    return null;
  }

  for (const property in robot) {
    inversed[robot[property]] = property;
  }

  return inversed;
}

module.exports = inverseRobot;
